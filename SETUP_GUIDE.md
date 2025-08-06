# DevelDuos Website Setup Guide

This guide will help you set up the complete DevelDuos website with all functionality working, including email forms and WhatsApp integration.

## 📋 Pre-Setup Checklist

- [ ] Gmail account: `develduos@gmail.com` (or your preferred email)
- [ ] WhatsApp Business number
- [ ] Domain name (optional, can use free hosting)
- [ ] 30 minutes for setup

## 🔧 Step 1: Clone and Install

1. **Download the project**
   ```bash
   # If you have git
   git clone <your-repo-url>
   cd develduos-website
   
   # Or download and extract the ZIP file
   ```

2. **Install dependencies**
   ```bash
   # Using bun (recommended)
   bun install
   
   # Or using npm
   npm install
   ```

3. **Test local development**
   ```bash
   bun dev
   ```
   Visit `http://localhost:5173` to see the website running locally.

## 📧 Step 2: EmailJS Setup (IMPORTANT)

This is crucial for the contact forms to work. Follow each step carefully:

### 2.1 Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create an account
3. Verify your email address
4. Log in to your EmailJS dashboard

### 2.2 Add Gmail Service
1. In the EmailJS dashboard, click "Email Services"
2. Click "Add New Service"
3. Select "Gmail"
4. Click "Connect Account" and sign in with `develduos@gmail.com`
5. Allow EmailJS to access your Gmail
6. **IMPORTANT**: Copy the Service ID (looks like `service_xxxxxx`)

### 2.3 Create Email Templates

You need to create 2 templates:

#### Template 1: Project Request
1. Go to "Email Templates" → "Create New Template"
2. Template Name: `Project Request Form`
3. Subject: `New Project Request from {{from_name}}`
4. Content (copy this exactly):
```
Hello DevelDuos Team,

You have received a new project request from your website.

STUDENT DETAILS:
Name: {{student_name}}
Course: {{course}}
Branch: {{branch}}
Phone: {{phone_number}}
WhatsApp: {{whatsapp_number}}

PROJECT DETAILS:
Budget Range: {{budget_range}}
Deadline: {{deadline}}

REQUIREMENTS:
{{custom_requirements}}

--
This request was submitted on {{submission_date}} through the DevelDuos website.
```
5. Click "Save"
6. **IMPORTANT**: Copy the Template ID (looks like `template_xxxxxx`)

#### Template 2: Contact Form
1. Create another new template
2. Template Name: `Contact Form Submission`
3. Subject: `Contact Form: {{subject}}`
4. Content (copy this exactly):
```
Hello DevelDuos Team,

You have received a new message through your website contact form.

FROM: {{from_name}}
EMAIL: {{from_email}}
SUBJECT: {{subject}}

MESSAGE:
{{message}}

--
This message was submitted on {{submission_date}} through the DevelDuos website.
```
5. Click "Save"
6. **IMPORTANT**: Copy the Template ID (looks like `template_xxxxxx`)

### 2.4 Get Your Public Key
1. In EmailJS dashboard, go to "Account" → "General"
2. Find "Public Key" section
3. **IMPORTANT**: Copy your Public Key (looks like `xxxxxxxxxxxxxx`)

### 2.5 Update Website Configuration
1. Open `src/lib/emailjs-config.ts` in your code editor
2. Replace the placeholder values:
   ```typescript
   export const emailjsConfig = {
     publicKey: 'YOUR_ACTUAL_PUBLIC_KEY_HERE',
     serviceId: 'YOUR_ACTUAL_SERVICE_ID_HERE',
     
     templateIds: {
       projectRequest: 'YOUR_PROJECT_REQUEST_TEMPLATE_ID_HERE',
       contact: 'YOUR_CONTACT_TEMPLATE_ID_HERE'
     },
     
     toEmail: 'develduos@gmail.com'
   };
   ```

### 2.6 Test Email Forms
1. Save the file and restart your development server
2. Go to the "Request" page and fill out the form
3. Check `develduos@gmail.com` for the email
4. If it works, you're all set! If not, double-check your EmailJS configuration.

## 📱 Step 3: WhatsApp Integration

1. **Get your WhatsApp Business number** (e.g., `+919876543210`)

2. **Update all WhatsApp links in the code:**
   
   Search for `+919876543210` in these files and replace with your number:
   - `src/components/Navigation.tsx`
   - `src/components/Footer.tsx`
   - `src/pages/HomePage.tsx`
   - `src/pages/RequestPage.tsx`
   - `src/pages/ContactPage.tsx`

3. **Test WhatsApp links** by clicking them on your website

## 🎨 Step 4: Customize Content

### 4.1 Update Company Information
Edit these files to match your business:

**About Page** (`src/pages/AboutPage.tsx`):
- Founder's story
- Team member details
- Company achievements

**Homepage** (`src/pages/HomePage.tsx`):
- Testimonials (replace with real ones)
- Service pricing
- Project categories

**Contact Page** (`src/pages/ContactPage.tsx`):
- Business hours
- Location details
- Contact information

### 4.2 Update Meta Tags
Edit `index.html`:
```html
<title>DevelDuos - Your Company Tagline</title>
<meta name="description" content="Your company description" />
```

### 4.3 Update Logo and Branding
- Replace the logo in `src/components/Navigation.tsx`
- Update the company name and colors if needed

## 🚀 Step 5: Deploy Your Website

### Option A: Netlify (Free & Easy)
1. Go to [netlify.com](https://netlify.com)
2. Sign up/log in
3. Drag and drop your project folder OR connect your Git repository
4. Build settings:
   - Build command: `bun run build` or `npm run build`
   - Publish directory: `dist`
5. Click "Deploy"
6. Your website will be live at a `xxxxx.netlify.app` URL

### Option B: Vercel (Free & Fast)
1. Go to [vercel.com](https://vercel.com)
2. Sign up/log in with GitHub
3. Import your project
4. Deploy with default settings
5. Your website will be live at a `xxxxx.vercel.app` URL

### Option C: Traditional Web Hosting
1. Run `bun run build` on your computer
2. Upload the `dist` folder contents to your web hosting
3. Point your domain to the hosting

## ✅ Step 6: Final Testing

Test these features on your live website:

- [ ] Navigation works on all devices
- [ ] All pages load correctly
- [ ] Project request form sends emails to `develduos@gmail.com`
- [ ] Contact form sends emails to `develduos@gmail.com`
- [ ] WhatsApp links open correctly
- [ ] Website looks good on mobile phones
- [ ] All images and content display properly

## 🔧 Troubleshooting

### Forms not sending emails?
1. Check EmailJS configuration in `src/lib/emailjs-config.ts`
2. Verify all IDs are correct (no `YOUR_` placeholders)
3. Check browser console for error messages
4. Test EmailJS templates directly from their dashboard

### WhatsApp links not working?
1. Ensure phone number format is correct: `+[country code][number]`
2. Check that links start with `https://wa.me/`

### Website not loading after deployment?
1. Check build logs for errors
2. Verify build command and output directory
3. Clear browser cache

## 📞 Need Help?

If you encounter issues:
1. Check the browser console for error messages
2. Verify all configuration files are updated
3. Test locally before deploying
4. Contact your developer for advanced customization

## 🎯 Next Steps

After setup:
1. **Content**: Add real testimonials and project examples
2. **SEO**: Submit to Google Search Console
3. **Analytics**: Add Google Analytics for tracking
4. **Marketing**: Share your website on social media
5. **Domain**: Consider purchasing a custom domain name

---

**Congratulations! Your DevelDuos website is now ready to help students achieve their academic goals! 🎉**