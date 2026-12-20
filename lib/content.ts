export interface Page { slug: string; title: string; kicker: string; summary: string; points: { t: string; d: string }[]; steps?: string[]; }

export const PLATFORM: Page[] = [
  { slug: 'capture', title: 'Document capture', kicker: 'Input', summary: 'Bring paper scans, phone photos, PDFs and image files into one intake point, with no template setup.',
    points: [
      { t: 'Drag-and-drop and bulk upload', d: 'Upload PDFs, JPG, PNG and WebP files straight from the browser. Every file is stored privately and tied to your workspace.' },
      { t: 'Private storage per user', d: 'Files live in an access-controlled bucket. Row-level security means only the account that uploaded a file can open it.' },
      { t: 'Clean file records', d: 'Each document gets a status, a type, a timestamp and a full processing history from the moment it arrives.' }] },
  { slug: 'classification', title: 'Classification', kicker: 'Step 1', summary: 'Work out what each document is before reading it, so the right fields are pulled from the right page.',
    points: [
      { t: 'Automatic document typing', d: 'Invoices, receipts, application forms, ID documents, bank statements and more are recognised from content, not file names.' },
      { t: 'Your own document types', d: 'Define a type once with the fields you need. FormDigit applies it to every matching document from then on.' },
      { t: 'Confidence on every call', d: 'Each classification carries a confidence score so uncertain documents can be sent to a person instead of guessed at.' }] },
  { slug: 'extraction', title: 'Data extraction', kicker: 'Step 2', summary: 'Read printed and handwritten text and return structured fields, line items and tables as clean JSON.',
    points: [
      { t: 'Printed and handwritten text', d: 'A multimodal model reads the page the way a person does, including messy scans and filled-in forms.' },
      { t: 'Fields, tables and line items', d: 'Capture single values such as totals and dates, and repeating structures such as invoice lines.' },
      { t: 'Strict, validated output', d: 'Model output is parsed against a schema. Anything malformed is rejected and flagged rather than stored silently.' }] },
  { slug: 'human-in-the-loop', title: 'Human-in-the-loop review', kicker: 'Step 3', summary: 'When the machine is unsure, a person decides. Review is fast because the answer is already filled in.',
    points: [
      { t: 'Exception queue', d: 'Only the documents that fail a rule or fall below your confidence threshold land in the review queue.' },
      { t: 'Side-by-side correction', d: 'See the original file next to the extracted fields. Edit a value, approve the document, move on.' },
      { t: 'Corrections are recorded', d: 'Every edit is stored with who made it and when, so accuracy can be measured honestly.' }] },
  { slug: 'validation', title: 'Validation and decisioning', kicker: 'Step 4', summary: 'Deterministic rules check what the model returned. Maths is done by code, never by guesswork.',
    points: [
      { t: 'Built-in checks', d: 'Required fields, date formats, numeric formats and email patterns are verified on every document.' },
      { t: 'Arithmetic verification', d: 'Line items are summed and compared with the stated total. A mismatch sends the document to review.' },
      { t: 'Clear outcomes', d: 'Each document ends as approved or needs review, with the exact reasons listed.' }] },
  { slug: 'export', title: 'Output and export', kicker: 'Output', summary: 'Get machine-readable data out in the format your systems already understand.',
    points: [
      { t: 'JSON and CSV', d: 'Download one document or a whole batch. Field names match the document type you defined.' },
      { t: 'Stable structure', d: 'Output keys never drift between runs, so downstream spreadsheets and scripts keep working.' },
      { t: 'Full lineage', d: 'Exports carry the document id, type, status and review state for easy reconciliation.' }] },
  { slug: 'analytics', title: 'Analytics and reporting', kicker: 'Insight', summary: 'See volume, automation rate and review load across your workspace, from real processing data.',
    points: [
      { t: 'Automation rate', d: 'The share of documents approved without a human touch, measured from your own data.' },
      { t: 'Review load', d: 'Track how many documents wait for review and which fields are corrected most often.' },
      { t: 'Usage and credits', d: 'See monthly document usage against your plan limit at any time.' }] },
  { slug: 'security', title: 'Security and privacy', kicker: 'Trust', summary: 'Your documents are yours. Access is locked to your account and sensitive keys never reach the browser.',
    points: [
      { t: 'Row-level security', d: 'Database policies restrict every record and file to its owner. This is enforced in the database, not only in the app.' },
      { t: 'Server-side secrets', d: 'AI and payment credentials are held on the server. The browser never sees them.' },
      { t: 'Verified payments', d: 'Plan upgrades are applied only after a signed payment confirmation, never because of a redirect.' }] },
];

export const SOLUTIONS: Page[] = [
  { slug: 'accounts-payable', title: 'Accounts payable', kicker: 'Finance', summary: 'Turn supplier invoices into approved, checked records without retyping a single line.',
    points: [{ t: 'Invoice capture', d: 'Vendor, invoice number, dates, tax and totals pulled from any layout.' }, { t: 'Total checks', d: 'Line items are added up by code and compared with the invoice total.' }, { t: 'Exception handling', d: 'Only mismatches and low-confidence invoices reach a person.' }],
    steps: ['Upload supplier invoices', 'Extract vendor, dates, lines and totals', 'Verify arithmetic', 'Approve or correct', 'Export to your accounting tool'] },
  { slug: 'insurance', title: 'Insurance claims', kicker: 'Insurance', summary: 'Digitise claim forms, supporting letters and receipts so adjusters start with data, not paperwork.',
    points: [{ t: 'Claim form intake', d: 'Policy numbers, claimant details, dates and amounts as structured fields.' }, { t: 'Handwriting support', d: 'Filled-in paper forms are read as readily as typed ones.' }, { t: 'Consistent records', d: 'Every claim follows the same schema, ready for review or export.' }],
    steps: ['Receive claim packets', 'Classify each document', 'Extract policy and claim fields', 'Flag gaps for review', 'Export a clean claim record'] },
  { slug: 'healthcare', title: 'Healthcare administration', kicker: 'Healthcare', summary: 'Reduce the manual work in patient intake, referral and billing paperwork.',
    points: [{ t: 'Intake forms', d: 'Demographic and insurance fields captured from paper or scanned forms.' }, { t: 'Referral letters', d: 'Key details lifted from letters into consistent records.' }, { t: 'Reviewer in control', d: 'Staff confirm anything the system is unsure about before it is used.' }],
    steps: ['Scan or upload forms', 'Extract patient and insurer fields', 'Validate formats', 'Staff review', 'Export to your records process'] },
  { slug: 'financial-services', title: 'Financial services', kicker: 'Banking and lending', summary: 'Process applications, statements and ID documents with consistent, reviewable data.',
    points: [{ t: 'Application packs', d: 'Applicant details and supporting documents captured in one pass.' }, { t: 'Bank statements', d: 'Transactions and balances turned into rows you can analyse.' }, { t: 'Audit-friendly', d: 'Every correction is recorded with its author and time.' }],
    steps: ['Collect application documents', 'Classify and extract', 'Rule-check each field', 'Resolve exceptions', 'Hand off structured data'] },
  { slug: 'logistics', title: 'Logistics and supply chain', kicker: 'Logistics', summary: 'Keep shipments moving by reading bills of lading, delivery notes and customs paperwork automatically.',
    points: [{ t: 'Shipping documents', d: 'Consignee, references, quantities and dates extracted from varied layouts.' }, { t: 'Delivery proofs', d: 'Signed delivery notes turned into searchable records.' }, { t: 'Volume ready', d: 'Bulk upload handles end-of-day batches without a bottleneck.' }],
    steps: ['Upload shipping paperwork', 'Identify document type', 'Extract references and quantities', 'Review exceptions', 'Export to your tracking system'] },
  { slug: 'government', title: 'Public sector', kicker: 'Government', summary: 'Move citizen forms and applications from inbox piles to structured case data.',
    points: [{ t: 'Application intake', d: 'Handwritten and typed forms become consistent records.' }, { t: 'Backlog reduction', d: 'Bulk processing clears queues that manual entry cannot.' }, { t: 'Accountable decisions', d: 'People approve what the system cannot, and every step is logged.' }],
    steps: ['Digitise incoming forms', 'Extract applicant data', 'Check completeness', 'Caseworker review', 'Export to case systems'] },
];

export const RESOURCES: Page[] = [
  { slug: 'guides', title: 'Guides', kicker: 'Learn', summary: 'Practical walkthroughs for setting up document types, validation rules and review workflows.',
    points: [{ t: 'Getting started in ten minutes', d: 'Create an account, define a document type, upload a file and read the results.' }, { t: 'Choosing fields that matter', d: 'Keep schemas small and focused so accuracy stays high and review stays fast.' }, { t: 'Setting confidence thresholds', d: 'Balance automation against review effort using your own approval data.' }] },
  { slug: 'blog', title: 'Blog', kicker: 'Insights', summary: 'Ideas on document automation, data quality and keeping people in the loop.',
    points: [{ t: 'Why handwriting still matters', d: 'Paper forms are not going away. Here is how modern models read them.' }, { t: 'Rules beat guesses for maths', d: 'Why totals and tax should be computed by code, not predicted by a model.' }, { t: 'Designing a review queue people like', d: 'Small interface choices that make exception handling quick.' }] },
  { slug: 'faq', title: 'Help centre', kicker: 'Support', summary: 'Answers to common questions about accounts, billing, usage and data handling.',
    points: [{ t: 'Accounts and sign-in', d: 'Create an account, recover a password and manage your profile.' }, { t: 'Billing and plans', d: 'How plans, document limits and upgrades work.' }, { t: 'Your data', d: 'Where files are stored, who can see them and how to delete them.' }] },
];

export const COMPANY: Page[] = [
  { slug: 'about', title: 'About FormDigit', kicker: 'Company', summary: 'We build document automation that people can trust because it shows its work.',
    points: [{ t: 'Our purpose', d: 'Paperwork should not need retyping. We turn documents into dependable data.' }, { t: 'Our approach', d: 'Use AI to read, use code to check, and use people to decide the hard cases.' }, { t: 'Our commitment', d: 'Clear pricing, honest accuracy reporting and customer-owned data.' }] },
  { slug: 'contact', title: 'Contact', kicker: 'Get in touch', summary: 'Tell us about your documents and we will reply with a clear next step.', points: [] },
  { slug: 'legal', title: 'Privacy and terms', kicker: 'Legal', summary: 'How we handle your information and the terms that apply to using FormDigit.',
    points: [{ t: 'Privacy', d: 'We store only what is needed to run your account and process your documents. Files are private to your account and can be deleted by you at any time.' }, { t: 'Terms', d: 'FormDigit is provided as a service. You are responsible for the documents you upload and for reviewing extracted data before relying on it.' }, { t: 'Payments', d: 'Payments are handled by Stripe. We do not store card details.' }] },
];

export const FAQ = [
  { q: 'What kinds of documents can FormDigit read?', a: 'PDFs and image files (JPG, PNG, WebP) up to 15 MB each, including scans, phone photos and filled-in forms with handwriting.' },
  { q: 'How accurate is extraction?', a: 'Accuracy depends on document quality and the fields you ask for. That is why every document is scored, checked by rules and routed to a reviewer when it is uncertain. The analytics page shows your real automation and correction rates.' },
  { q: 'Who can see my documents?', a: 'Only you. Files and extracted data are protected by row-level security tied to your account.' },
  { q: 'Do I need to build templates?', a: 'No. Describe the fields you want once as a document type. There are no per-layout templates to maintain.' },
  { q: 'How does billing work?', a: 'Choose Starter, Professional or Business. Payments run through Stripe, and your plan is applied after Stripe confirms the payment.' },
  { q: 'What happens when I reach my monthly limit?', a: 'Processing pauses until the next period or until you upgrade. Documents already processed stay available.' },
];

export const DOC_TYPES = [
  { id: 'invoice', name: 'Invoice', fields: ['vendor_name', 'invoice_number', 'invoice_date', 'due_date', 'currency', 'subtotal', 'tax', 'total'], table: 'line_items' },
  { id: 'receipt', name: 'Receipt', fields: ['merchant', 'date', 'currency', 'subtotal', 'tax', 'total', 'payment_method'], table: 'line_items' },
  { id: 'application_form', name: 'Application form', fields: ['full_name', 'date_of_birth', 'email', 'phone', 'address', 'signature_present', 'date_signed'], table: '' },
  { id: 'id_document', name: 'ID document', fields: ['full_name', 'document_number', 'date_of_birth', 'expiry_date', 'issuing_country'], table: '' },
  { id: 'bank_statement', name: 'Bank statement', fields: ['account_holder', 'account_number', 'period_start', 'period_end', 'opening_balance', 'closing_balance'], table: 'transactions' },
];
