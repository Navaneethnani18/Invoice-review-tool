# Verification log
Executed on Linux using the shipped shell extraction worker, Poppler, English Tesseract and the browser parser imported in Node. The fixtures are synthetic. The oracle in tests/verify.mjs checks vendor, reference, both dates, both complete item rows, all totals and the exact warnings for every file.

| Fixture | Expected exception | Observed |
|---|---|---|
| 01-clean.pdf | None | Both rows sum to 31.00. Tax 6.20 and total 37.20 reconcile. |
| 02-repeat.pdf | Duplicate | Same identity as recorded fixture 01. Flagged. |
| 03-total.pdf | Arithmetic | Preserved printed 38.20. Flagged the 1.00 difference. |
| 04-date.pdf | Ambiguous due date | Initially also emitted a spurious date-order warning from string comparison. Fixed and reran. Only the format warning remains. |
| 05-scan.png | None | OCR recovered both rows and header values exactly. |
| 06-cropped.png | Missing reference | OCR could not recover the covered number. Returned blank and blocked recording. |

The narrated video presents captured fixture results. The local Chromium launcher lacked its browser executable, so the visual upload flow was not exercised. Maven, a JDK compiler, and Docker were unavailable in the development environment. Spring compilation, multipart transport and container startup require independent verification. Six fixtures demonstrate behavior, not an accuracy estimate.
