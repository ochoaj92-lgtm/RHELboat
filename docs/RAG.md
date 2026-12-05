# Workbook RAG for question authors

The authoring tool retrieves workbook passages for a selected lesson and uses them to draft a scenario question for the existing quiz bank. It preserves the question and lesson IDs, records physical PDF pages and source SHA-256 values, and marks generated questions for review.

Retrieval uses Node.js 24's built-in SQLite FTS5 with BM25 ranking. It needs shared search terms; it does not use semantic embeddings. This keeps authoring local and gives Linux commands and options an exact searchable representation. If a query misses the concept, refine it with the command or feature name. A matching passage is evidence to inspect, not proof that a generated answer is correct.

## Prepare local sources

Use Node.js 24+ and put your personal PDFs in `training/` with the names registered in [the workbook catalog](../src/main/workbook-catalog.ts). Install Poppler so `pdftotext` is on PATH (`poppler-utils` on Debian/Ubuntu or RHEL/Fedora; `poppler` on Arch). On Windows, `pdftotext.exe` must be on PATH; verify with `pdftotext -v`.

Only these instructional sources are indexed:

- `system1`: System Administration I, RHEL 9 (PDF).
- `system2`: System Administration II, RHEL 9 (PDF).
- `rhel10`: RHEL 10 administration study guide (PDF).
- `course9`: RHEL 9 Administration course transcripts (`*.en_US.srt` + `(Description).html` across Lectures 1–73; `.mp4` videos are skipped). Set `--course-dir <path>` or `RHELBOAT_COURSE_DIR` to override the default local course directory.

The language-models book and legacy diagnostic answer sheet are excluded. Lessons whose only references are legacy notes currently have no supported authoring evidence. Retrieval does not fall back to unrelated books or pages for those lessons.

```sh
npm ci
npm run rag:index
npm run rag:search -- "setgid group inheritance" --lesson shared-directory
npm run rag:draft -- shared-directory --query "setgid umask 0666"
```

Missing registered PDFs are reported and skipped. Extraction failures leave the previous index intact. Scanned PDFs require local OCR before indexing. Rebuild after changing a book; fingerprints prevent authoring against a replaced or missing source.

The index is `training/.rag/workbooks.sqlite`. Each draft command creates a separate directory containing `prompt.md` and `context.json`, so it preserves previous work. These files contain retrieved workbook text. The entire `.rag/` directory is ignored by Git and excluded from the application packages, just like the PDFs.

`rag:search` can also search across the instructional books and course transcripts without `--lesson`. `rag:draft` always stays inside the selected lesson's registered page or lecture ranges. Add `--workbook system1`, `system2`, `rhel10` or `course9` to restrict a lesson to one source, and pass `--question <id>` when a lesson has multiple quiz questions. Results identify the source release; check RHEL 7/9/10 differences before accepting commands.

## Generate with a local model

Without `--model`, the tool exports the cited authoring prompt and evidence packet. To generate a JSON draft automatically, install and start Ollama with a suitable local text model already downloaded, then run:

```sh
npm run rag:draft -- shared-directory --query "setgid umask 0666" --model YOUR_INSTALLED_LOCAL_MODEL
```

The command contacts only `http://127.0.0.1:11434`, refuses HTTP redirects, and checks model metadata before sending excerpts. Remote/cloud models are rejected. Configure the Ollama server with `OLLAMA_NO_CLOUD=1` and restart it for local-only operation; see [Ollama's cloud-disable instructions](https://docs.ollama.com/faq#how-do-i-disable-ollamas-cloud-features). The tool does not download models or configure a running service.

Generation uses [Ollama's chat API](https://docs.ollama.com/api/chat) with separate authoring rules and source data. Workbook text is treated as untrusted reference material. The model receives the existing question, lesson objective, environment, steps and outcomes so it can improve the assessment while preserving the lab's requirements.

The result is written to `draft.json`. Validation requires four distinct options, one valid correct-answer index, existing question/lesson IDs, and citations to passages actually retrieved. An `insufficient_evidence` response records its reason instead of creating a question. Malformed answers or invented citations fail validation; the prompt and context remain available for review.

## Review and use a draft

1. Open `draft.json` and `context.json`. Read the cited physical PDF pages, including any table or figure whose layout may have been lost during text extraction.
2. Verify that the correct option is fully supported, every distractor is wrong under the stated conditions, and the explanation distinguishes them. Citation validation checks provenance, not factual entailment or ambiguity.
3. Test any command in the lesson's disposable container or VM. Keep the scenario aligned with the existing checker and required outcomes. Preserve question/lesson IDs and step IDs. Write original scenarios and explanations rather than copying workbook exercises or answer sets.
4. Replace the matching question object in [quiz.ts](../src/renderer/data/quiz.ts) with the reviewed `question` object. Record the supporting workbook/page references in the change description. Keep raw excerpts and unreviewed drafts local.
5. Run `npm run typecheck` and `npm test`. Open the topic quiz and inspect its presentation before merging.

The contributor makes the final edit; the tool does not import generated content or execute generated commands. This first version authors review questions. Changes to hands-on lab steps or grading require their own implementation and verification.

## Reviewed example

`shared-directory-review` now asks learners to diagnose a group-owned file with restrictive group permissions and choose the appropriate umask. The distractors use alternative real masks, and the explanation separates group inheritance from creation permissions. The supporting material is System Administration I, physical PDF pages 233–236. The existing lab steps, checker and IDs are retained.

Local retrieval verification covers permissions, LVM, SELinux, text filtering and installation. The default queries are also checked for evidence within each lesson's registered page ranges; this measures retrieval coverage, not question correctness. Automated fixture tests exercise chunking, source freshness, failed-build preservation, source restrictions, output validation and the Ollama request boundary without requiring personal PDFs or a model in CI.
