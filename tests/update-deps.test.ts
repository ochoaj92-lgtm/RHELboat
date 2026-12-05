import assert from "node:assert/strict";
import test from "node:test";
import {
    buildUpdatePlan,
    classifyOutdated,
    isExactSpec,
    majorVersion,
    parseOptions,
    resolveNpmCommand,
    summarizeAudit,
} from "../scripts/update-deps.ts";

test("parseOptions parses valid flags and rejects invalid arguments", () => {
    const parsed = parseOptions(["--dry-run", "--major", "--skip=tailwindcss,typescript", "--no-verify"]);
    assert.deepEqual(parsed, {
        check: false,
        dryRun: true,
        major: true,
        noVerify: true,
        help: false,
        skip: ["tailwindcss", "typescript"],
    });

    assert.equal(parseOptions(["--check"]).check, true);
    assert.equal(parseOptions(["-h"]).help, true);
    assert.throws(() => parseOptions(["--force"]), /Unknown argument/);
    assert.throws(() => parseOptions(["--skip="]), /requires at least one package name/);
    assert.throws(() => parseOptions(["--skip=../bad"]), /Invalid package name/);
});

test("classifyOutdated separates in-range, exact-pinned same-major, and major upgrades", () => {
    const manifest = {
        dependencies: {
            "@xterm/xterm": "^6.0.0",
            vue: "^3.5.45",
        },
        devDependencies: {
            prettier: "3.8.1",
            tailwindcss: "^3.4.19",
            typescript: "~5.9.3",
            electron: "^43.2.0",
        },
    };
    const outdated = {
        vue: { current: "3.5.45", wanted: "3.5.47", latest: "3.5.47" },
        prettier: { current: "3.8.1", wanted: "3.8.1", latest: "3.10.2" },
        tailwindcss: { current: "3.4.19", wanted: "3.4.19", latest: "4.3.5" },
        typescript: { current: "5.9.3", wanted: "5.9.3", latest: "7.0.2" },
        electron: { current: "43.8.7", wanted: "43.9.1", latest: "45.6.1" },
        "electron-builder": { current: "26.18.1", wanted: "26.18.0", latest: "26.18.0" },
        "transitive-only": { current: "1.0.0", wanted: "1.0.1", latest: "1.0.1" },
    };

    const classified = classifyOutdated(outdated, {
        ...manifest,
        devDependencies: { ...manifest.devDependencies, "electron-builder": "^26.18.0" },
    });
    assert.deepEqual(
        classified.inRange.map(item => item.name),
        ["electron", "vue"],
    );
    assert.deepEqual(
        classified.sameMajorPinned.map(item => item.name),
        ["prettier"],
    );
    assert.deepEqual(
        classified.major.map(item => item.name),
        ["electron", "tailwindcss", "typescript"],
    );
    assert.equal(isExactSpec("3.8.1"), true);
    assert.equal(isExactSpec("~5.9.3"), false);
    assert.equal(majorVersion("v45.6.1"), 45);
    assert.equal(majorVersion("latest"), null);
});

test("summarizeAudit extracts counts and surfaces npm audit errors", () => {
    const summary = summarizeAudit({
        metadata: {
            vulnerabilities: { info: 0, low: 1, moderate: 11, high: 1, critical: 0, total: 13 },
        },
    });
    assert.deepEqual(summary, { info: 0, low: 1, moderate: 11, high: 1, critical: 0, total: 13 });

    assert.throws(
        () => summarizeAudit({ error: { code: "EAI_AGAIN", summary: "Network unavailable" } }),
        /Network unavailable/,
    );
});

test("buildUpdatePlan applies safe updates by default, never uses --force, and honors --major and --skip", () => {
    const manifest = {
        dependencies: { vue: "^3.5.45" },
        devDependencies: {
            prettier: "3.8.1",
            tailwindcss: "^3.4.19",
            electron: "^43.2.0",
        },
    };
    const classified = classifyOutdated(
        {
            vue: { current: "3.5.45", wanted: "3.5.47", latest: "3.5.47" },
            prettier: { current: "3.8.1", wanted: "3.8.1", latest: "3.10.2" },
            tailwindcss: { current: "3.4.19", wanted: "3.4.19", latest: "4.3.5" },
            electron: { current: "43.8.7", wanted: "43.9.1", latest: "45.6.1" },
        },
        manifest,
    );
    const auditWithIssues = { info: 0, low: 0, moderate: 2, high: 0, critical: 0, total: 2 };

    assert.deepEqual(buildUpdatePlan(classified, auditWithIssues, parseOptions(["--check"])), []);

    const safePlan = buildUpdatePlan(classified, auditWithIssues, parseOptions([]));
    assert.deepEqual(
        safePlan.map(step => step.args),
        [
            ["update"],
            ["install", "--save-dev", "--save-exact", "prettier@3.10.2"],
            ["audit", "fix"],
            ["run", "typecheck"],
            ["test"],
        ],
    );
    assert.equal(
        safePlan.some(step => step.args.includes("--force")),
        false,
    );

    const majorSkippedPlan = buildUpdatePlan(
        classified,
        { info: 0, low: 0, moderate: 0, high: 0, critical: 0, total: 0 },
        parseOptions(["--major", "--skip=tailwindcss,vue", "--no-verify"]),
    );
    assert.deepEqual(
        majorSkippedPlan.map(step => step.args),
        [
            ["install", "--save-dev", "--save-exact", "prettier@3.10.2"],
            ["install", "--save-dev", "electron@45.6.1"],
        ],
    );
});

test("resolveNpmCommand prefers npm_execpath when invoked through npm", () => {
    const viaNpm = resolveNpmCommand({ npm_execpath: "/usr/lib/node_modules/npm/bin/npm-cli.js" });
    assert.equal(viaNpm.command, process.execPath);
    assert.deepEqual(viaNpm.prefixArgs, ["/usr/lib/node_modules/npm/bin/npm-cli.js"]);
    assert.equal(viaNpm.shell, false);
});
