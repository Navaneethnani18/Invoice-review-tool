# Questions & Assumptions
No council representative answered these questions. Each working assumption is a prototype decision.

| Question for the accounts team | Working assumption and consequence |
|---|---|
| Which supplier layouts, languages and currencies account for most volume? | English labelled invoices, one currency, two decimal places, integer quantities. Validate on supplier-stratified samples before a pilot. |
| Can we use a cloud model? What retention period applies? | Keep OCR local. Delete temporary uploads on normal completion. Browser storage retains vendor/reference until cleared. Process crashes may leave temporary files. |
| Which system knows whether an invoice has already been paid? | Only a recorded review in this browser is available. Confirm payment status separately. |
| Can references repeat across years or supplier branches? | Match vendor and reference ignoring case and repeated vendor spaces. Aliases can evade matching and legitimate repeats may be flagged. |
| How do suppliers express tax, freight, discounts and rounding? | Expect subtotal plus one tax to equal total exactly. Unsupported layouts need manual review. |
| Which dates can be missing? | Require invoice and due dates in ISO format. Preserve ambiguous text for investigation. |
| Who can correct a value or release payment? | A clerk checks the original and records review locally. Corrections and payments happen outside the prototype. |
| How large are batches and how are staff authenticated? | One document per upload, two concurrent reads per server. Run privately with synthetic files until access controls and retention are agreed. |
