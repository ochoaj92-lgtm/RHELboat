import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export type DependencySection = "dependencies" | "devDependencies";

export interface OutdatedEntry {
    current?: string;
    wanted?: string;
    latest?: string;
    dependent?: string;
    type?: string;
}

export interface PackageManifest {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
}

export interface PackageUpdate {
    name: string;
    section: DependencySection;
    spec: string;
    exact: boolean;
    current: string;
    wanted: string;
    latest: string;
}

export interface OutdatedClassification {
    inRange: PackageUpdate[];
    sameMajorPinned: PackageUpdate[];
    major: PackageUpdate[];
}

export interface AuditCounts {
    info: number;
    low: number;
    moderate: number;
    high: number;
    critical: number;
    total: number;
}

export interface UpdateOptions {
    check: boolean;
    dryRun: boolean;
    major: boolean;
    noVerify: boolean;
    help: boolean;
    skip: string[];
}

export interface PlannedStep {
    label: string;
    args: string[];
    allowAuditExitCode?: boolean;
}

const PACKAGE_NAME_PATTERN = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/;

export function parseOptions(argv: string[]): UpdateOptions {
    const options: UpdateOptions = {
        check: false,
        dryRun: false,
        major: false,
        noVerify: false,
        help: false,
        skip: [],
    };
    for (const arg of argv) {
        if (arg === "--check") options.check = true;
        else if (arg === "--dry-run") options.dryRun = true;
        else if (arg === "--major") options.major = true;
        else if (arg === "--no-verify") options.noVerify = true;
        else if (arg === "--help" || arg === "-h") options.help = true;
        else if (arg.startsWith("--skip=")) {
            const names = arg
                .slice("--skip=".length)
                .split(",")
                .map(name => name.trim())
                .filter(Boolean);
            if (names.length === 0) throw new Error("--skip requires at least one package name.");
            for (const name of names) {
                if (!PACKAGE_NAME_PATTERN.test(name)) throw new Error(`Invalid package name in --skip: ${name}`);
                if (!options.skip.includes(name)) options.skip.push(name);
            }
        } else {
            throw new Error(`Unknown argument: ${arg}. Run with --help for usage.`);
        }
    }
    return options;
}

export function majorVersion(version: string): number | null {
    const match = /^v?(\d+)\./.exec(version.trim());
    return match ? Number(match[1]) : null;
}

export function compareSemver(left: string, right: string): number {
    const parse = (value: string) => {
        const match = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?/.exec(value.trim());
        if (!match) return null;
        return {
            parts: [Number(match[1]), Number(match[2]), Number(match[3])],
            prerelease: match[4] ?? "",
        };
    };
    const a = parse(left);
    const b = parse(right);
    if (!a || !b) return left.localeCompare(right);
    for (let i = 0; i < 3; i++) {
        if (a.parts[i] !== b.parts[i]) return a.parts[i] - b.parts[i];
    }
    if (a.prerelease === b.prerelease) return 0;
    if (!a.prerelease) return 1;
    if (!b.prerelease) return -1;
    return a.prerelease.localeCompare(b.prerelease);
}

export function isExactSpec(spec: string): boolean {
    return /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(spec.trim());
}

export function classifyOutdated(
    outdated: Record<string, OutdatedEntry>,
    manifest: PackageManifest,
): OutdatedClassification {
    const result: OutdatedClassification = { inRange: [], sameMajorPinned: [], major: [] };
    for (const [name, entry] of Object.entries(outdated).sort(([a], [b]) => a.localeCompare(b))) {
        const section: DependencySection | null =
            manifest.dependencies && name in manifest.dependencies
                ? "dependencies"
                : manifest.devDependencies && name in manifest.devDependencies
                  ? "devDependencies"
                  : null;
        if (!section) continue;
        const spec = manifest[section]![name];
        const current = entry.current ?? "";
        const wanted = entry.wanted ?? current;
        const latest = entry.latest ?? wanted;
        if (!current || !latest) continue;
        const item: PackageUpdate = {
            name,
            section,
            spec,
            exact: isExactSpec(spec),
            current,
            wanted,
            latest,
        };
        const wantedNewer = compareSemver(wanted, current) > 0;
        const latestNewer = compareSemver(latest, current) > 0;
        if (wantedNewer) result.inRange.push(item);
        const currentMajor = majorVersion(current);
        const latestMajor = majorVersion(latest);
        if (latestNewer && currentMajor !== null && latestMajor !== null && latestMajor > currentMajor) {
            result.major.push(item);
        } else if (!wantedNewer && latestNewer && item.exact) {
            result.sameMajorPinned.push(item);
        }
    }
    return result;
}

export function summarizeAudit(payload: unknown): AuditCounts {
    if (!payload || typeof payload !== "object") {
        throw new Error("Unexpected empty response from npm audit.");
    }
    const record = payload as {
        error?: { code?: string; summary?: string };
        metadata?: { vulnerabilities?: Partial<AuditCounts> };
    };
    if (record.error) {
        throw new Error(record.error.summary || record.error.code || "npm audit failed.");
    }
    const counts = record.metadata?.vulnerabilities ?? {};
    const info = Number(counts.info ?? 0);
    const low = Number(counts.low ?? 0);
    const moderate = Number(counts.moderate ?? 0);
    const high = Number(counts.high ?? 0);
    const critical = Number(counts.critical ?? 0);
    const total = Number(counts.total ?? info + low + moderate + high + critical);
    return { info, low, moderate, high, critical, total };
}

function appendInstallSteps(steps: PlannedStep[], label: string, items: PackageUpdate[]) {
    const groups = new Map<string, { section: DependencySection; exact: boolean; specs: string[] }>();
    for (const item of items) {
        const key = `${item.section}:${item.exact ? "exact" : "range"}`;
        const group = groups.get(key) ?? { section: item.section, exact: item.exact, specs: [] };
        group.specs.push(`${item.name}@${item.latest}`);
        groups.set(key, group);
    }
    for (const group of groups.values()) {
        const args = ["install", group.section === "devDependencies" ? "--save-dev" : "--save-prod"];
        if (group.exact) args.push("--save-exact");
        args.push(...group.specs);
        steps.push({ label: `${label} (${group.specs.join(", ")})`, args });
    }
}

export function buildUpdatePlan(
    classification: OutdatedClassification,
    auditAll: AuditCounts,
    options: UpdateOptions,
): PlannedStep[] {
    if (options.check) return [];
    const skip = new Set(options.skip);
    const steps: PlannedStep[] = [];
    const majors = options.major ? classification.major.filter(item => !skip.has(item.name)) : [];
    const majorNames = new Set(majors.map(item => item.name));
    const inRange = classification.inRange.filter(item => !skip.has(item.name) && !majorNames.has(item.name));
    const skippedInRange = classification.inRange.some(item => skip.has(item.name));
    const pinned = classification.sameMajorPinned.filter(item => !skip.has(item.name));

    if (inRange.length > 0) {
        const args = skippedInRange ? ["update", ...inRange.map(item => item.name)] : ["update"];
        steps.push({ label: "Update compatible dependencies", args });
    }
    if (pinned.length > 0) {
        appendInstallSteps(steps, "Update exact-pinned same-major packages", pinned);
    }
    if (majors.length > 0) {
        appendInstallSteps(steps, "Upgrade major packages", majors);
    }
    if (auditAll.total > 0) {
        steps.push({
            label: "Apply safe security patches (without --force)",
            args: ["audit", "fix"],
            allowAuditExitCode: true,
        });
    }
    if (steps.length > 0 && !options.noVerify) {
        steps.push({ label: "Run typecheck", args: ["run", "typecheck"] });
        steps.push({ label: "Run unit tests", args: ["test"] });
    }
    return steps;
}

export function resolveNpmCommand(env: NodeJS.ProcessEnv = process.env): {
    command: string;
    prefixArgs: string[];
    shell: boolean;
} {
    const execPath = env.npm_execpath;
    if (execPath && /\.[cm]?js$/i.test(execPath)) {
        return { command: process.execPath, prefixArgs: [execPath], shell: false };
    }
    if (process.platform === "win32") {
        return { command: "npm.cmd", prefixArgs: [], shell: true };
    }
    return { command: "npm", prefixArgs: [], shell: false };
}

function runNpmJson(args: string[], cwd: string): unknown {
    const npm = resolveNpmCommand();
    const result = spawnSync(npm.command, [...npm.prefixArgs, ...args], {
        cwd,
        encoding: "utf8",
        shell: npm.shell,
        maxBuffer: 10 * 1024 * 1024,
    });
    if (result.error) throw result.error;
    const raw = result.stdout.trim();
    if (!raw) {
        if (result.status === 0) return {};
        throw new Error(result.stderr.trim() || `npm ${args.join(" ")} failed with exit code ${result.status}`);
    }
    let parsed: unknown;
    try {
        parsed = JSON.parse(raw);
    } catch {
        throw new Error(
            `Could not parse JSON from npm ${args.join(" ")}: ${result.stderr.trim() || raw.slice(0, 300)}`,
        );
    }
    if (parsed && typeof parsed === "object" && "error" in parsed) {
        const err = (parsed as { error?: { summary?: string; code?: string } }).error;
        throw new Error(err?.summary || err?.code || `npm ${args.join(" ")} returned an error.`);
    }
    return parsed;
}

function runNpmStep(step: PlannedStep, cwd: string) {
    console.log(`\n==> ${step.label}: npm ${step.args.join(" ")}`);
    const npm = resolveNpmCommand();
    const result = spawnSync(npm.command, [...npm.prefixArgs, ...step.args], {
        cwd,
        stdio: "inherit",
        shell: npm.shell,
    });
    if (result.error) throw result.error;
    const ok = result.status === 0 || (step.allowAuditExitCode === true && result.status === 1);
    if (!ok) {
        throw new Error(`Step failed (${step.label}): npm ${step.args.join(" ")} exited with code ${result.status}`);
    }
}

function formatAuditLine(label: string, counts: AuditCounts): string {
    if (counts.total === 0) return `${label}: 0 vulnerabilities`;
    return `${label}: ${counts.total} (critical: ${counts.critical}, high: ${counts.high}, moderate: ${counts.moderate}, low: ${counts.low})`;
}

function printReport(
    classification: OutdatedClassification,
    auditRuntime: AuditCounts,
    auditAll: AuditCounts,
    options: UpdateOptions,
) {
    console.log("RHELboat dependency check");
    console.log("-------------------------");
    console.log(formatAuditLine("Runtime audit", auditRuntime));
    console.log(formatAuditLine("Full audit   ", auditAll));

    if (classification.inRange.length === 0 && classification.sameMajorPinned.length === 0) {
        console.log("\nSafe updates : none (all compatible versions are up to date)");
    } else {
        console.log("\nSafe updates available:");
        for (const item of classification.inRange) {
            console.log(`  - ${item.name} (${item.section}): ${item.current} -> ${item.wanted} [range ${item.spec}]`);
        }
        for (const item of classification.sameMajorPinned) {
            console.log(`  - ${item.name} (${item.section}): ${item.current} -> ${item.latest} [exact pin]`);
        }
    }

    if (classification.major.length > 0) {
        const label = options.major ? "Major upgrades queued (--major):" : "Held major upgrades (pass --major to opt in):";
        console.log(`\n${label}`);
        for (const item of classification.major) {
            const skipped = options.skip.includes(item.name) ? " [skipped]" : "";
            console.log(`  - ${item.name} (${item.section}): ${item.current} -> ${item.latest}${skipped}`);
        }
    }
}

function printUsage() {
    console.log(`Usage: node scripts/update-deps.ts [options]

Options:
  --check            Report outdated packages and security advisories without modifying files
  --dry-run          Print planned update and verification commands without running them
  --major            Also upgrade direct dependencies to newer major versions
  --skip=a,b         Comma-separated package names to exclude from updates
  --no-verify        Skip running typecheck and unit tests after updates
  -h, --help         Show this help message`);
}

function main() {
    const options = parseOptions(process.argv.slice(2));
    if (options.help) {
        printUsage();
        return;
    }
    const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
    const manifest = JSON.parse(readFileSync(join(repoRoot, "package.json"), "utf8")) as PackageManifest;
    const outdatedRaw = runNpmJson(["outdated", "--json"], repoRoot) as Record<string, OutdatedEntry>;
    const auditAll = summarizeAudit(runNpmJson(["audit", "--json"], repoRoot));
    const auditRuntime = summarizeAudit(runNpmJson(["audit", "--omit=dev", "--json"], repoRoot));
    const classification = classifyOutdated(outdatedRaw, manifest);

    printReport(classification, auditRuntime, auditAll, options);
    if (options.check) return;

    const plan = buildUpdatePlan(classification, auditAll, options);
    if (plan.length === 0) {
        console.log("\nEverything safe to update is already current. No changes made.");
        return;
    }
    if (options.dryRun) {
        console.log("\nDry run — planned commands:");
        for (const step of plan) {
            console.log(`  npm ${step.args.join(" ")}  # ${step.label}`);
        }
        return;
    }
    for (const step of plan) {
        runNpmStep(step, repoRoot);
    }
    const postRuntime = summarizeAudit(runNpmJson(["audit", "--omit=dev", "--json"], repoRoot));
    const postAll = summarizeAudit(runNpmJson(["audit", "--json"], repoRoot));
    console.log("\nPost-update summary:");
    console.log(`  ${formatAuditLine("Runtime audit", postRuntime)}`);
    console.log(`  ${formatAuditLine("Full audit   ", postAll)}`);
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
    try {
        main();
    } catch (error) {
        console.error(error instanceof Error ? error.message : String(error));
        process.exitCode = 1;
    }
}
