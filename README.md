# TG NOX ACADEMY

A responsive, bilingual-ready trading education website starter for **tgnoxaca.com**.

## Included

- Professional financial-terminal inspired design
- Responsive homepage and navigation
- Course catalog and course details
- Login and registration interface previews
- Student dashboard preview
- Admin dashboard preview
- Contact page
- English/Bangla language toggle on translated homepage elements
- Static deployment configuration for Cloudflare Pages

## Important status

This package is a **frontend starter / visual prototype**. It does not yet include production authentication, database, payment processing, video hosting, student records, or admin authorization. Login, registration, contact and dashboard pages are previews only. Do not collect real passwords or payment information with this version.

## Deploy with Cloudflare Pages using GitHub

1. Extract this ZIP.
2. Upload the contents of the `tg-nox-academy` folder to a new GitHub repository (not the ZIP file itself).
3. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the GitHub repository.
5. Framework preset: **None**.
6. Build command: leave blank.
7. Build output directory: `/` (the repository root).
8. Deploy.
9. In the Pages project, open **Custom domains** and add `tgnoxaca.com`.
10. Follow Cloudflare's DNS instructions. Keep domain registration and account recovery details under your control.

If Cloudflare's current interface requires a build command or a different output directory, follow its current Pages documentation.

## Local preview

You can open `index.html` directly in a browser. For a local server, use VS Code Live Server or run a static server from this directory.

## Project files

- `index.html` — homepage
- `courses.html` — course catalog
- `course.html` — course detail preview
- `login.html` — login UI preview
- `register.html` — registration UI preview
- `dashboard.html` — student dashboard preview
- `admin.html` — admin dashboard preview
- `contact.html` — contact page
- `assets/style.css` — design system and responsive styles
- `assets/app.js` — navigation, language toggle and demo form behaviour

## Next development phase

Connect a secure backend, database, role-based access control, payment gateway webhooks, video delivery and admin-managed course content before accepting students or payments.
