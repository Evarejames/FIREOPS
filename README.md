# FIREOPS

FIREOPS is a web-first operations platform for UK fire-safety and fire-security contractors. The first release focuses on customer/site records, fire-equipment asset registers, inspection records, defects and corrective actions, and exportable service reports.

## Product principles
- Record what a competent technician actually inspected; never fabricate results or imply certification.
- Keep an attributable audit trail for important changes.
- Isolate each contractor's data at the database level.
- Make the first release useful on phone and desktop without requiring a native app.
- Validate workflows with contractors before expanding scope.

## Initial MVP
1. Contractor workspace and authenticated users.
2. Customer and site register.
3. Fire-equipment asset register (asset type, location, identifier, service interval and status).
4. Inspection visits and technician-entered checklists/results.
5. Defect and corrective-action tracking.
6. Printable/PDF service reports with clear author and timestamp.
7. Due/overdue service reminders.

QR labels, offline-first operation, customer portal, quotations, invoicing, payments and AI-assisted drafting are later phases. AI must never invent inspection evidence or sign off work.

## Proposed stack
- Next.js App Router + TypeScript
- Supabase Auth and PostgreSQL
- Supabase Storage for controlled report/document storage
- Server-side PDF generation
- Email provider for reminders (to be selected)
- Stripe only after workflow and pricing validation

## Environments
- GitHub: Evarejames/FIREOPS
- Supabase: dedicated project fireops in eu-west-2
- FIREOPS is separate from the existing NEXUS AI project.
- Never commit credentials, service-role keys, customer data, or production exports.

## Security baseline
- Enable Row Level Security on every exposed application table.
- Enforce tenant membership and role checks in database policies; do not trust client-supplied tenant IDs.
- Keep service-role/secret keys server-side only.
- Store authorization roles in trusted server-managed metadata or relational membership tables, never user-editable user metadata.
- Keep an audit trail for inspection edits, status changes and corrective actions.
- Test cross-tenant access denial before onboarding real customers.

## Development status
Infrastructure projects are created. Application scaffolding, schema, authentication, RLS policies and automated tests are not yet implemented. Do not treat the product as production-ready until these controls and the technician workflow have been verified.

## First validation target
Recruit three UK fire-safety contractors and test one complete workflow: create customer/site → register equipment → record an inspection → raise/close a defect → issue a report. Prioritise correctness and time saved over feature count.