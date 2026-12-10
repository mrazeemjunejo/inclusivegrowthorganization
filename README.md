# Inclusive Growth Welfare Organization — Website

A responsive React + Vite website ready to deploy on Vercel.

## Run locally
1. Install Node.js (LTS): https://nodejs.org/
2. Extract this project ZIP.
3. Open a terminal in the extracted folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL shown by Vite (usually http://localhost:5173).

## Deploy to Vercel
1. Create a GitHub account and a new repository.
2. Upload the extracted project files to the repository.
3. Sign in at https://vercel.com/ and choose **Add New → Project**.
4. Import the GitHub repository.
5. Vercel should detect Vite automatically:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
6. Click **Deploy**. Vercel will provide a `.vercel.app` address.

You can also deploy with Vercel CLI:
```bash
npm install
npm run build
npm install -g vercel
vercel
```

## Update website content
- Edit executive body, members, focus areas, past activities and proposed dates in `src/main.jsx`.
- WhatsApp number and Facebook page are near the top of `src/main.jsx`.
- The supplied banner artwork has been cropped to create `public/igo-logo.png` for the header, hero and footer. Replace this file with an official high-resolution transparent PNG/SVG if available.

## Important notes
- The website is a static frontend. WhatsApp links work; there is no database, member login, online donation processing, or admin panel.
- The 2027 activity calendar is clearly marked **proposed**. Confirm dates and event details before publishing announcements.
- No CNIC numbers, private member phone numbers or other sensitive identity data are displayed.
- Registration wording should be checked against the final registration certificate before adding a registration number or formal legal status claim.
- Manzil Project is shown as supplied by the organization. Add verified project scope, dates and CSSP approval/branding only when confirmed.
- Vercel Hobby is intended for personal, non-commercial use. Review Vercel's current plan terms before using it for a public NGO website that solicits donations, runs fundraising, or otherwise engages in commercial activity.
