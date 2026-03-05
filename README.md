# PathAbroad — Study & Travel Abroad Consulting Website

A clean, professional Next.js website for your abroad consulting services.

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, services overview, how it works, CTA |
| Services | `/services` | Detailed study abroad + travel tracks, FAQ |
| Apply | `/apply` | 5-step intake form: details, goals, questions, documents, review |
| Contact | `/contact` | Simple contact form |

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure your email
Copy the example env file and fill in your credentials:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Gmail or other SMTP details.

**Using Gmail?** You need an App Password (not your regular password):
1. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Generate a password for "Mail"
3. Use that as `SMTP_PASS`

### 3. Run locally
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000)

### 4. Deploy
Deploy to [Vercel](https://vercel.com) (recommended — works with Next.js out of the box):
1. Push this folder to GitHub
2. Connect to Vercel
3. Add your environment variables in Vercel's dashboard
4. Deploy!

## Customization

- **Business name**: Search and replace `PathAbroad` with your name
- **Email**: Update `hello@pathabroad.com` in `components/Footer.tsx` and `app/contact/page.tsx`
- **Colors**: Edit `tailwind.config.js` — the sage green palette is in the `colors` section
- **Questions on Apply page**: Edit `app/apply/page.tsx` — the form is in the Step 2 section

## How Applications Work

When someone submits the Apply form:
1. Their details + all uploaded documents are emailed to `RECEIVER_EMAIL`
2. The email includes a `Reply-To` set to the applicant's email — just hit reply to respond
3. They see a confirmation screen

