# Council Invoice Review: Navaneeth Chary

## The problem, in my words
A clerk needs to transcribe an invoice once, check what the reader saw and catch a repeat before it enters the payment system.

## Questions I asked (and the answers), and questions I'd still ask
The brief supplies the upload and review workflow. No council interview took place. The open questions cover the authoritative payment ledger, supplier formats, tax rounding, privacy and approval authority. See [Questions & Assumptions](QUESTIONS-AND-ASSUMPTIONS.md).

## Assumptions I made
One English invoice per file, labelled header fields, ISO dates and rows ending in quantity, unit price and amount. The retained duplicate index belongs to one browser profile. A clerk verifies every candidate against the original.

## What I built and how to run it
A Java 21 Spring Boot multipart endpoint accepts PDF, PNG and JPEG. Poppler reads digital PDF text first. For sparsely populated pages it renders the page and passes it through Tesseract's trained English OCR model. Images go directly to OCR. Plain JavaScript maps the resulting text to structured fields and reconciles integer cents. Missing or conflicting fields, inconsistent sums, date problems and possible duplicates block recording. Source text is visible for comparison.

From the repository root with Docker Desktop or Docker Engine running:

```sh
docker build -t invoice-desk .
docker run --rm -p 127.0.0.1:8080:8080 invoice-desk
```

Open http://localhost:8080 and upload samples/01-clean.pdf. Record the checked invoice, then upload samples/02-repeat.pdf. The Docker route also works on Windows without Python. Alternatively, on Linux install JDK 21, Maven, Bash, GNU coreutils, file, poppler-utils, tesseract-ocr and its English language data. Run `mvn spring-boot:run`. The PORT environment variable defaults to 8080.

## How I checked it works
With Node 20+ and the Linux reader dependencies installed, run `node tests/verify.mjs` from the repository root. [Verification log](VERIFICATION.md) describes six cases, a discovered defect, and the limits of testing. [Captured test output](tests/observed.jsonl) lists extracted values.

## How I used AI tools
OpenAI Codex generated and revised the Java endpoint, document reader, browser interface, synthetic fixtures, assertions, documentation and narrated demo. Tesseract supplies the runtime machine-learning component for scans. Label matching and review decisions use explicit rules. No hosted model credentials are required.

## What I'd do next with more time
Start with anonymised invoices from the top suppliers. Multi-column forms, broken OCR, credit notes and missing text layers can yield incomplete results. Consistent numbers can still belong to the wrong vendor. Add original-page highlighting, audited corrections, staff sign-in and a transactional duplicate check against the payment ledger shared across clerks. Concurrent tabs can overwrite browser history. This demo supplies no payment integration.

## Demo
[Watch the narrated verification walkthrough](demo/invoice-desk-demo.mp4). It presents the captured extraction results for all six files. The browser walkthrough could not be recorded. The Spring HTTP endpoint and Docker image have not been run in the authoring environment.
