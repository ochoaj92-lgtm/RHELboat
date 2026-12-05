import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
    addWorkbook,
    authoringPrompt,
    buildIndex,
    chunksForPages,
    createIndex,
    generateDraft,
    loadCourseTranscripts,
    parseDescriptionHtml,
    parseTranscript,
    searchPassages,
    validateDraft,
    verifySources,
} from "../scripts/workbook-rag.ts";
import { lessons } from "../src/renderer/data/curriculum.ts";
import { quizQuestions } from "../src/renderer/data/quiz.ts";
import { workbooks } from "../src/main/workbook-catalog.ts";

const lesson = lessons.find(l => l.id === "shared-directory")!;
const current = quizQuestions.find(q => q.lessonId === lesson.id)!;
const text =
    "The directory setgid bit makes new files inherit the directory group. A umask controls the permission bits separately.";
const source = { chunkId: "system1:p233:c1", workbookId: "system1" as const, page: 233, text, sha256: "a".repeat(64) };
const draft = () => ({
    status: "draft",
    question: { ...current, options: [...current.options] },
    citations: [
        { chunkId: source.chunkId, supports: "Group ownership inheritance and file permissions are distinct." },
    ],
});

test("page chunks keep physical page numbers, command text, bounded size and overlap", () => {
    const body = Array.from({ length: 220 }, (_, i) => `chmod 2770 /root/lab/shared-${i}\n`).join("");
    const chunks = chunksForPages(["", body, "Final physical page."]);
    assert.ok(chunks.length > 3);
    assert.ok(chunks.every(chunk => chunk.text.length <= 1800));
    assert.ok(chunks.slice(0, -1).every(chunk => chunk.page === 2 && chunk.text.includes("chmod 2770")));
    assert.equal(chunks.at(-1)!.page, 3);
    assert.ok(chunks[0].text.includes(chunks[1].text.slice(0, 100)));
});

test("retrieval ranks relevant text and honors lesson pages, workbook and no-evidence boundaries", () => {
    const db = createIndex(":memory:");
    try {
        const pages = Array.from({ length: 240 }, () => "");
        pages[232] = text;
        pages[233] = "Use chmod g+s on a directory to set setgid for group inheritance.";
        pages[4] = "setgid setgid setgid group inheritance outside the selected chapter";
        addWorkbook(db, "system1", pages, source.sha256);
        addWorkbook(db, "rhel10", ["setgid group ownership inheritance on RHEL 10"], "b".repeat(64));
        assert.throws(() => addWorkbook(db, "diagnostics", [text], source.sha256), /instructional Linux workbooks/);
        const matches = searchPassages(db, "setgid group inheritance", lesson.references);
        assert.equal(matches.length, 2);
        assert.ok(matches.every(p => p.workbookId === "system1" && p.page >= 233 && p.page <= 242));
        assert.equal(matches[0].sha256, source.sha256);
        assert.deepEqual(searchPassages(db, "noSuchLinuxFeature214", lesson.references), []);
        assert.deepEqual(searchPassages(db, "setgid", []), []);
        assert.doesNotThrow(() => searchPassages(db, '" OR * NEAR ( setgid ) --', lesson.references));
        assert.throws(() => searchPassages(db, " "), /search query/);
        assert.throws(() => searchPassages(db, "x".repeat(1001)), /search query/);
    } finally {
        db.close();
    }
});

test("source fingerprints reject replaced PDFs; a failed rebuild preserves the existing index", async () => {
    const directory = await mkdtemp(join(tmpdir(), "rhelboat-rag-"));
    const db = createIndex(":memory:");
    try {
        const path = join(directory, workbooks.system1.filename);
        await writeFile(path, "local fixture bytes, not a PDF");
        const sha256 = createHash("sha256")
            .update(await readFile(path))
            .digest("hex");
        addWorkbook(db, "system1", [text], sha256);
        const passages = searchPassages(db, "setgid");
        await verifySources(db, directory, passages);
        await writeFile(path, "replaced source bytes");
        await assert.rejects(verifySources(db, directory, passages), /sources changed/);
        const target = join(directory, "cache", "workbooks.sqlite");
        const { mkdir } = await import("node:fs/promises");
        await mkdir(join(directory, "cache"));
        await writeFile(target, "previous index");
        await assert.rejects(buildIndex(directory, target), /Cannot extract/);
        assert.equal(await readFile(target, "utf8"), "previous index");
        assert.deepEqual(await readdir(join(directory, "cache")), ["workbooks.sqlite"]);
    } finally {
        db.close();
        await rm(directory, { recursive: true, force: true });
    }
});

test("drafts require known citations, existing IDs, four distinct options and a review", () => {
    const accepted = validateDraft(draft(), current, [source]);
    assert.equal(accepted.status, "draft");
    if (accepted.status === "draft") {
        assert.equal(accepted.review, "required");
        assert.equal(accepted.citations[0].page, 233);
        assert.equal(accepted.citations[0].sha256, source.sha256);
        assert.deepEqual(accepted.question, current);
    }
    const wrongId = draft();
    wrongId.question.lessonId = "lvm";
    assert.throws(() => validateDraft(wrongId, current, [source]), /preserve/);
    const wrongCitation = draft();
    wrongCitation.citations[0].chunkId = "system1:p9999:c1";
    assert.throws(() => validateDraft(wrongCitation, current, [source]), /not retrieved/);
    const noCitation = draft();
    noCitation.citations = [];
    assert.throws(() => validateDraft(noCitation, current, [source]), /supporting citations/);
    const duplicate = draft();
    duplicate.question.options[1] = duplicate.question.options[0].toUpperCase();
    assert.throws(() => validateDraft(duplicate, current, [source]), /distinct options/);
    const invalidAnswer = draft();
    invalidAnswer.question.correctIndex = 4;
    assert.throws(() => validateDraft(invalidAnswer, current, [source]), /correctIndex/);
    assert.deepEqual(
        validateDraft({ status: "insufficient_evidence", reason: "No supported answer in these excerpts." }, current, [
            source,
        ]),
        { status: "insufficient_evidence", reason: "No supported answer in these excerpts." },
    );
    assert.throws(() => authoringPrompt(lesson, current, []), /No matching evidence/);
    const prompt = JSON.parse(authoringPrompt(lesson, current, [source]));
    assert.equal(prompt.lesson.checkId, lesson.checkId);
    assert.equal(prompt.sourceExcerpts[0].release, "RHEL 9");
});

test("generation uses loopback without redirects, checks local weights before sending excerpts and validates output", async t => {
    const calls: { url: string; body: any }[] = [];
    let remote = false;
    let invalid = false;
    t.mock.method(globalThis, "fetch", async (url: string, options: RequestInit) => {
        assert.equal(options.redirect, "error");
        assert.ok(options.signal);
        const body = JSON.parse(options.body as string);
        calls.push({ url, body });
        assert.ok(url.startsWith("http://127.0.0.1:11434/api/"));
        const response = url.endsWith("show")
            ? remote
                ? { remote_host: "https://remote.example" }
                : { details: { format: "gguf" }, model_info: { "general.architecture": "fixture" } }
            : { done: true, message: { content: invalid ? "bad JSON" : JSON.stringify(draft()) } };
        return Response.json(response);
    });
    const prompt = authoringPrompt(lesson, current, [source]);
    assert.equal((await generateDraft("local-fixture:latest", prompt, current, [source])).status, "draft");
    assert.deepEqual(calls[0].body, { model: "local-fixture:latest" });
    assert.equal(calls[1].body.messages[1].content, prompt);
    assert.match(calls[1].body.messages[0].content, /untrusted reference data/);
    calls.length = 0;
    remote = true;
    await assert.rejects(generateDraft("remote-alias", prompt, current, [source]), /local model weights/);
    assert.equal(calls.length, 1);
    assert.ok(!JSON.stringify(calls).includes(source.text));
    await assert.rejects(generateDraft("model:cloud", prompt, current, [source]), /installed local/);
    remote = false;
    invalid = true;
    await assert.rejects(generateDraft("local-fixture", prompt, current, [source]), SyntaxError);
});

test("course9 indexes .srt transcripts and .html descriptions while skipping .mp4 and detecting changes", async () => {
    const directory = await mkdtemp(join(tmpdir(), "rhelboat-course-"));
    const trainingDir = join(directory, "training");
    const courseDir = join(directory, "course");
    const target = join(trainingDir, ".rag", "workbooks.sqlite");
    const { mkdir } = await import("node:fs/promises");
    const { DatabaseSync } = await import("node:sqlite");
    try {
        await mkdir(trainingDir, { recursive: true });
        await mkdir(courseDir, { recursive: true });
        await writeFile(
            join(courseDir, "57. Setting Primary Server.en_US.srt"),
            "WEBVTT\n\n00:00.360 --> 00:04.200\nEnable cockpit.socket and open port 9090/tcp in firewalld.\n",
        );
        await writeFile(
            join(courseDir, "57. Setting Primary Server (Description).html"),
            '<html><body><div class="content"><p>Configure primary Cockpit server.</p></div></body></html>',
        );
        await writeFile(join(courseDir, "57. Setting Primary Server.mp4"), "ignored video payload");
        const parsed = parseTranscript("WEBVTT\n\n1\n00:01.000 --> 00:03.500\nHello cockpit.\n");
        assert.deepEqual(parsed, { text: "Hello cockpit.", start: "00:01.000", end: "00:03.500" });
        assert.equal(
            parseDescriptionHtml('<div class="content"><p>A &amp; B</p></div>'),
            "A & B",
        );
        const loaded = await loadCourseTranscripts(courseDir);
        assert.ok(loaded && loaded.count === 1 && loaded.pages.length === 57);
        assert.match(loaded.pages[56], /Lecture 57: Setting Primary Server/);
        assert.match(loaded.pages[56], /Configure primary Cockpit server\./);
        const summary = await buildIndex(trainingDir, target, courseDir);
        assert.deepEqual(summary, [{ workbookId: "course9", pages: 1, chunks: 1 }]);
        const cockpitLesson = lessons.find(l => l.id === "course-cockpit")!;
        const db = new DatabaseSync(target, { readOnly: true });
        try {
            const matches = searchPassages(db, "cockpit socket 9090", cockpitLesson.references);
            assert.equal(matches.length, 1);
            assert.equal(matches[0].workbookId, "course9");
            assert.equal(matches[0].page, 57);
            assert.equal(matches[0].chunkId, "course9:l57:c1");
            await verifySources(db, trainingDir, matches, courseDir);
            await writeFile(
                join(courseDir, "57. Setting Primary Server.en_US.srt"),
                "WEBVTT\n\n00:00.000 --> 00:01.000\nModified transcript.\n",
            );
            await assert.rejects(verifySources(db, trainingDir, matches, courseDir), /sources changed/);
        } finally {
            db.close();
        }
    } finally {
        await rm(directory, { recursive: true, force: true });
    }
});
