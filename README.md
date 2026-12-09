# HaveYourCake — V6 (Concept A refined)

This release keeps the client's preferred first concept: ivory, burgundy and champagne gold, the approved hero direction and editorial typography.

## What's fixed and improved
- Added complete layouts and styling for the Events Gallery and both enquiry journeys (the earlier build had page markup without matching page styles).
- Added responsive layouts for desktop, tablet and mobile across Home, About, Events and Enquiry.
- Rebuilt the footer with a clear final call-to-action, brand statement and useful page navigation.
- Fixed the enquiry tabs so customers can switch between signature-design personalisation and bespoke enquiries.
- Connected both enquiry forms to a WhatsApp message builder, including the selected design, size, tiers, colour, floral/decorative choices and customer details.
- Added Events Gallery category filtering.
- Improved mobile navigation, keyboard handling, reduced-motion support and loader fallback.
- Removed the unused maximalist Concept B folder from this client-approved release to keep the repository focused on Concept A.

## Publish on GitHub Pages
1. Download and extract the V6 ZIP.
2. Upload all files and folders from the extracted folder into the existing repository root.
3. Replace existing files when GitHub asks; keep `index.html` in the repository root.
4. Commit the changes. GitHub Pages will publish the update at the existing URL.

## WhatsApp setup
Open `script.js` and replace `947XXXXXXXX` in `WHATSAPP_NUMBER` with the business WhatsApp number using digits only, including the country code. Until configured, forms validate and show a preview-mode message instead of opening an invalid WhatsApp link.

## Before launch
- Replace sample imagery and sample event stories with the client's approved photography and real project details.
- Replace the three sample signature designs and confirm actual size, tier, colour and decoration options.
- Replace preview testimonials with real, approved customer reviews or remove them.
- Configure the WhatsApp number.
- Test forms and layouts on real iOS and Android devices.

This is a static website. Enquiries are sent via WhatsApp and are not stored in a database.
