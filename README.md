# Council Invoice Review: Navaneeth Chary

## The problem, in my words

The council paid the same invoice twice. Its accounts team also spends time typing details from PDFs and scans. I built Invoice Desk so a clerk can upload an invoice, check what the tool picked up, and see which details need a closer look.

## Questions I asked (and the answers), and questions I'd still ask

The brief told me who would use the tool and what they needed to check. I didn’t speak directly with the council. The first thing I’d ask is where staff check whether an invoice has already been paid. I’d also ask for examples from their usual suppliers and find out who handles a mismatch. I wrote down my [questions and working assumptions](QUESTIONS-AND-ASSUMPTIONS.md).

## Assumptions I made

I assumed each file contains one English invoice with labelled fields, one currency, and a subtotal plus tax. Unusual layouts or discounts may need a manual check. For this version, a clerk reviews invoices in one browser. Recording a review saves the supplier name and invoice number there. Another clerk using a different browser has a separate history.

## What I built and how to run it

I used Java 21 and Spring Boot to receive each upload. Poppler reads text from a PDF. For scans, Tesseract uses optical character recognition (OCR) to turn the words in the image into text. JavaScript then picks out the supplier, invoice number, dates, items, and totals. The clerk sees those fields beside the text the reader found.

To try it, start Docker Desktop and open a terminal in the folder containing the Dockerfile. Run:

```sh
docker build -t invoice-desk .
docker run --rm -p 127.0.0.1:8081:8080 invoice-desk
```

1. Open [Invoice Desk](http://localhost:8081), choose `samples/01-clean.pdf`, and click **Read invoice**.
2. Compare the result with the original PDF, then click **Record checked invoice**.
3. Upload `samples/02-repeat.pdf` in the same browser. You should see a possible duplicate warning.

You can upload a PDF, PNG, or JPEG up to 5 MB. PDFs can have up to four pages. Press **Ctrl+C** in the terminal to stop the app.

## How I checked it works

I uploaded the  Supply invoice in my browser and checked the figures myself. Two paper packs came to 25.00 and three folders came to 6.00. Adding 6.20 in tax gave 37.20, which matched the PDF.

The tests cover six samples, including a duplicate, a wrong total, an unclear date, a scan, and a cropped invoice. In the wrong-total sample, the supplier printed **38.20**. The tool kept that value and flagged the difference so the clerk could see exactly what was wrong. The [verification log](VERIFICATION.md) gives the results for all six and describes a date warning that was fixed during testing.

## How I used AI tools

 Java and Spring Boot are my strongest areas. OCR and the document-reading tools were new to me. I used AI assistance to build the prototype, then ran it locally and checked what came out against the original invoice.

## What I'd do next with more time

I’d connect the tool to the council’s payment records so clerks could spot a repeat even if someone else reviewed the first copy. I’d also try invoices from their regular suppliers to see which layouts the reader struggles with.

