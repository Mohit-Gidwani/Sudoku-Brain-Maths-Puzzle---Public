# Sudoku Public — Legal, Privacy & Play Store Documentation Portal

Self-contained static public website for **Sudoku: Brain & Maths Puzzle** (`com.elevateapps.sudoku.brainmathspuzzle`), ready to move into its own public repository and host on GitHub Pages, Cloudflare Pages, Netlify, or Vercel.

## Included Files
- `index.html` — Official showcase & documentation hub with app logo and interactive preview
- `privacy.html` — GDPR, UK GDPR, CCPA/CPRA & Google Play compliant Privacy Policy
- `terms.html` — Terms of Service / EULA (Virtual currency, No-Ads VIP, Ad terms)
- `legal.html` — Publisher imprint, trademark disclaimers & open-source SDK attributions
- `policy.html` — Play Store Data Safety table, Manifest permissions inventory & 2025–2026 compliance audit
- `data-deletion.html` — Account & Data Deletion URL required by Google Play Data Safety
- `app-ads.txt` — Authorized Digital Sellers template for AdMob
- `assets/logo.png` — Official application logo
- `styles.css` & `script.js` — Standalone styling & animations (zero external dependencies)

## Before Going Live on Google Play Console
1. Replace `[support@your-domain.com]`, `[legal@your-domain.com]`, and `[Your City / Country]` across the HTML files with your real contact details.
2. Replace `pub-0000000000000000` in `app-ads.txt` with your real Google AdMob Publisher ID.
3. Update `termsUrl` and `privacyUrl` inside `lib/ui/screens/welcome_terms_screen.dart` to match your deployed HTTPS URL.
