# BlueLogic Digital Private Limited website

Static site: no build step and no outside scripts or fonts. Upload these files to any static host.

Local preview: `npx http-server . -p 8080`

Note: `deploy.sh` is from the old setup and pushes to `main`.

Before going live
- Confirm the legal company name and every claim on the page.
- This package has no CNAME file. The old repository's CNAME points to bluelogicdigital.in,
  which has expired, so remove it until you have a new domain.
- No email address is shown. Add one once the new mailbox works.
- The enquiry form opens WhatsApp to +91 98676 99331.
