This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Email Configuration

The demo booking form sends email notifications using Gmail SMTP. To set this up:

1. **Create Gmail App Password**:
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification (if not already enabled)
   - Go to "App passwords" under 2-Step Verification
   - Select "Mail" and "Other (custom name)"
   - Enter "Trino Beta Access" as the name
   - Copy the 16-character password

2. **Update `.env.local`**:
   - Set `GMAIL_USER=your-gmail@gmail.com`
   - Set `GMAIL_APP_PASSWORD=your-16-character-app-password`

3. **Test the form** at http://localhost:3000

The form will send professional HTML emails to `adiljamaal88@gmail.com` when beta access requests are submitted.

**Template Variables**:
- `{{from_name}}` - The person's name
- `{{from_email}}` - The person's email  
- `{{message}}` - Their message
- `{{to_email}}` - Your email (shoukathmd@gmail.com)

### Configuration
Update `lib/emailjs-config.ts` with:
- **Service ID**: From your EmailJS dashboard
- **Template ID**: From your created template
- **Public Key**: From your EmailJS account settings

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
