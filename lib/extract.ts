import { DOC_TYPES } from './content';
export interface TypeDef { id: string; name: string; fields: string[]; table: string; }
export const builtinTypes = (): TypeDef[] => DOC_TYPES.map((t) => ({ ...t }));

const MODEL = () => process.env.GEMINI_MODEL || 'gemini-2.5-flash';
async function gemini(parts: any[]): Promise<any> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('AI processing is not configured: GEMINI_API_KEY is missing on the server.');
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL()}:generateContent`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } }),
  });
  if (!r.ok) throw new Error(`AI provider error (${r.status}). ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  const text = j?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join('') ?? '';
  if (!text) throw new Error('AI provider returned no content.');
  try { return JSON.parse(text.replace(/^```json|```$/g, '').trim()); } catch { throw new Error('AI provider returned malformed JSON.'); }
}
const file = (b64: string, mime: string) => ({ inline_data: { mime_type: mime, data: b64 } });

export async function classify(b64: string, mime: string, types: TypeDef[]) {
  const out = await gemini([{ text: `Classify this document into exactly one of these types: ${types.map((t) => t.id).join(', ')}, or "other" if none fit.
Return JSON only: {"doc_type": string, "confidence": number between 0 and 1}.` }, file(b64, mime)]);
  const ok = typeof out?.doc_type === 'string' && (types.some((t) => t.id === out.doc_type) || out.doc_type === 'other');
  if (!ok) throw new Error('Classification result was invalid.');
  return { docType: out.doc_type as string, confidence: clamp(Number(out.confidence)) };
}

export async function extract(b64: string, mime: string, t: TypeDef) {
  const tbl = t.table ? `, "${t.table}": [ {object with the columns visible in the table; numeric columns as numbers} ]` : '';
  const out = await gemini([{ text: `You are a precise document data extraction engine. Read the attached document ("${t.name}") and extract these fields: ${t.fields.join(', ')}.
Rules: dates as YYYY-MM-DD; monetary and numeric values as plain numbers (no symbols or thousands separators); currency as ISO 4217 code; use null when a value is not present or unreadable - never guess.
${t.table ? `Also extract every row of the repeating table as "${t.table}". For invoices/receipts use keys description, quantity, unit_price, amount.` : ''}
Return JSON only in this shape: {"fields": { <field>: <value or null> }, "field_confidence": { <field>: number 0-1 }${tbl}}` }, file(b64, mime)]);
  if (!out || typeof out.fields !== 'object' || out.fields === null) throw new Error('Extraction result was invalid.');
  const fields: Record<string, any> = {}; const conf: Record<string, number> = {};
  for (const f of t.fields) { fields[f] = out.fields[f] ?? null; conf[f] = clamp(Number(out.field_confidence?.[f] ?? 0.5)); }
  const rows = t.table && Array.isArray(out[t.table]) ? out[t.table].filter((x: any) => x && typeof x === 'object').slice(0, 500) : [];
  return { fields, conf, rows };
}
const clamp = (n: number) => (Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0.5);
