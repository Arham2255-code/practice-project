AMINOMAXPRO SQLITE INSTALL FIX

This update replaces better-sqlite3 (a native Node addon that failed to build on your Windows/Node 24 setup) with sql.js (SQLite compiled to WebAssembly, so it does not need node-gyp, Python, or Visual Studio C++ Build Tools).

FILES TO COPY
- package.json
- src/lib/db.ts
- src/app/api/contact/route.ts
- src/app/api/newsletter/route.ts
- src/components/contact/ContactForm.tsx
- src/components/layout/NewsletterForm.tsx

INSTALL
1. Close the running Next.js dev server with Ctrl+C.
2. Back up your practice-prject folder.
3. Extract this ZIP.
4. Copy the files/folders inside the extracted folder into the root of practice-prject, preserving folder structure. Allow replacement for the listed files.
5. In VS Code terminal, run: npm install
6. Then run: npm run dev

LOCAL DATABASE
The database file is created automatically at data/aminomaxpro.db. Contact form messages and newsletter email addresses are saved locally.

IMPORTANT DEPLOYMENT LIMITATION
This is a local SQLite file approach for development/testing. A normal SQLite file written by a Vercel serverless function is not durable shared storage and may be lost between invocations/deployments. Do not promise persistent production storage on Vercel with this local-file configuration. Before production deployment, agree on a persistent database host or a hosting platform with persistent disk.

SCOPE
This update only connects the general contact and newsletter forms. It does not implement product sales, checkout, payment processing, or order fulfillment.
