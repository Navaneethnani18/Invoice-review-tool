# Invoice-review-tool
# Council Invoice Review: Navaneeth Chary

## The problem, in my words
Council clerks retype supplier invoices from PDFs and scans. A mistyped amount can slip through, and a second copy of the same invoice can lead to a second payment. I built Invoice Desk so a clerk can check the extracted fields against the original and investigate warnings before recording a review.

## Questions I asked (and the answers), and questions I'd still ask
The brief tells me that the team receives PDFs and scans and that a clerk makes the review decision. I had no direct answers from council staff. I would ask:

- Which payment system records invoices already paid, and can references repeat across supplier branches or years?
- Which supplier layouts, date formats, taxes, discounts and rounding rules turn up most often?
- Who can correct an extracted value, and how long may we keep an invoice or its review history?

I documented the working answer for each question in [Questions & Assumptions](QUESTIONS-AND-ASSUMPTIONS.md).

## Assumptions I made
One English invoice per file, labelled header fields, ISO dates and rows ending in quantity, unit price and amount. The retained duplicate index belongs to one browser profile. A clerk verifies every candidate against the original.

## What I built and how to run it
A Java 21 Spring Boot multipart endpoint accepts PDF, PNG and JPEG. Poppler reads digital PDF text first. For sparsely populated pages it renders the page and passes it through Tesseract's trained English OCR model. Images go directly to OCR. Plain JavaScript maps the resulting text to structured fields and reconciles integer cents. Missing or conflicting fields, inconsistent sums, date problems and possible duplicates block recording. Source text is visible for comparison.

The upload limit is 5 MB per file and four pages per PDF. From the folder containing the Dockerfile, run these commands with Docker Desktop or Docker Engine running:

```sh
docker build -t invoice-desk .
docker run --rm -p 127.0.0.1:8080:8080 invoice-desk
```

Open [Invoice Desk](http://localhost:8080) and upload `samples/01-clean.pdf`. Compare the fields against the original, click **Record checked invoice**, then upload `samples/02-repeat.pdf` in the same browser at the same address. Press **Ctrl+C** in the terminal to stop. The Docker route also works on Windows without Python. Alternatively, on Linux install JDK 21, Maven, Bash, GNU coreutils, file, poppler-utils, tesseract-ocr and its English language data. Run `mvn spring-boot:run`. The PORT environment variable defaults to 8080.

## How I checked it works
I built the Docker image on Windows and uploaded the clean Alder Supply invoice in the browser. The result showed invoice **AS-01**, paper packs at **2 × 12.50**, and folders at **3 × 2.00**. The subtotal of **31.00** plus tax of **6.20** matched the printed total of **37.20**.

The automated checks cover six synthetic invoices. The incorrect-total fixture preserved the printed **38.20** and flagged the **1.00** difference. The cropped scan left the missing invoice number blank. Testing also caught an incorrect date-order warning on an ambiguous date. After the fix, only the date-format warning remained.

With Node 20+ and the Linux reader dependencies installed, run `node tests/verify.mjs` from the repository root. [Verification log](VERIFICATION.md) describes six cases, a discovered defect, and the limits of testing. [Captured test output](tests/observed.jsonl) lists extracted values.

## How I used AI tools
OpenAI Codex generated and revised the Java endpoint, document reader, browser interface, synthetic fixtures, assertions, documentation and narrated demo. Tesseract supplies the runtime machine-learning component for scans. Label matching and review decisions use explicit rules. No hosted model credentials are required.

## What I'd do next with more time
Start with anonymised invoices from the top suppliers. Multi-column forms, broken OCR, credit notes and missing text layers can yield incomplete results. Consistent numbers can still belong to the wrong vendor. Add original-page highlighting, audited corrections, staff sign-in and a transactional duplicate check against the payment ledger shared across clerks. Concurrent tabs can overwrite browser history. This demo supplies no payment integration.

## Demo: [Watch the narrated verification walkthrough](demo/invoice-desk-demo.mp4)

The recording shows captured results for all six test invoices. To try the upload and duplicate-review flow yourself, use the Docker commands above.
