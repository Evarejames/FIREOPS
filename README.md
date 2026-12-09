# FIREOPS

FIREOPS is a web-first operations workspace for fire safety service contractors.

## Current implementation

- Next.js App Router, TypeScript and Tailwind CSS foundation.
- Supabase Auth SSR helpers and password sign-in.
- Organisation-scoped PostgreSQL schema with row-level security.
- Role-aware database policies for owners, admins, office staff and technicians.
- Secure first-workspace creation RPC: the signed-in user becomes the owner; the client cannot assign roles.
- Initial authenticated dashboard and onboarding screens.
- Generated database types in `lib/database.types.ts`.

## Local setup

1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local`.
3. In Supabase project settings, copy the project URL and publishable/anon key into the matching environment variables.
4. Run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Authentication setup

Enable Email/Password in Supabase Auth. For the initial pilot, create or invite user accounts from the Supabase dashboard. After signing in, an account without an organisation membership can visit `/onboarding` to create its first workspace.

The onboarding RPC is restricted to authenticated users, validates the organisation name, rejects accounts that already belong to an organisation, and creates the organisation plus owner membership atomically.

## Security rules

- Never commit `.env.local`, service-role keys, passwords, access tokens or customer records.
- The Supabase service-role key is not required by the current browser/server client setup. If later introduced, it must remain server-only.
- Public repository visibility does not make customer data public; all tenant records remain protected by database grants and RLS.
- Do not trust user-editable metadata for organisation membership or roles.
- Inspection findings, service reports and certification decisions must be verified and signed off by competent, authorised personnel. FIREOPS does not fabricate inspection results or provide automated certification.

## Current limitations

The app foundation has not yet been built and tested in a local Node environment or deployed. Authenticated RLS isolation and role-specific permissions still require end-to-end tests using separate real test accounts. No production customer data should be entered until those tests pass.
