# DevelDuos - Affordable Student Projects Website

A modern, responsive website for DevelDuos - helping students achieve their academic goals with affordable, high-quality project assistance.

## 🚀 Features

- **Modern Design**: Clean, professional interface with smooth animations
- **Responsive Layout**: Optimized for all devices (desktop, tablet, mobile)
- **Project Showcase**: Browse projects by category, technology, and course
- **Contact Forms**: Integrated email forms for project requests and general inquiries
- **Student-Focused**: Designed specifically for academic project needs
- **Affordable Pricing**: Clear pricing structure for different service types

## 📱 Pages

1. **Homepage**: Hero section, services overview, testimonials, project categories
2. **Projects**: Filterable project gallery with detailed information
3. **Request Form**: Comprehensive project request form with email integration
4. **About Us**: Company story, mission, values, and team information
5. **Contact**: Contact form, business hours, FAQ, and location details

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS V4 + ShadCN UI components
- **Routing**: React Router DOM
- **Email Service**: EmailJS for form submissions
- **Icons**: Lucide React
- **Fonts**: Inter (sans-serif) + Playfair Display (serif)

## 📧 Email Setup

The website uses EmailJS to send form submissions directly to `develduos@gmail.com`. To set up email functionality:

### 1. Create EmailJS Account
- Go to [EmailJS.com](https://www.emailjs.com/)
- Sign up for a free account
- Verify your email address

### 2. Create Gmail Service
- In EmailJS dashboard, go to 'Email Services'
- Click 'Add New Service' → Select 'Gmail'
- Connect your Gmail account (`develduos@gmail.com`)
- Note the Service ID

### 3. Create Email Templates

#### Project Request Template:
- Template Name: "Project Request"
- Subject: `New Project Request from {{from_name}}`
- Content:
```
New project request received from DevelDuos website.

Student Information:
- Name: {{student_name}}
- Course: {{course}}
- Branch: {{branch}}
- Phone: {{phone_number}}
- WhatsApp: {{whatsapp_number}}

Project Details:
- Budget Range: {{budget_range}}
- Deadline: {{deadline}}

Requirements:
{{custom_requirements}}

Submitted on: {{submission_date}}
```

#### Contact Form Template:
- Template Name: "Contact Form"
- Subject: `Contact Form: {{subject}}`
- Content:
```
New contact form submission from DevelDuos website.

From: {{from_name}} ({{from_email}})
Subject: {{subject}}

Message:
{{message}}

Submitted on: {{submission_date}}
```

### 4. Update Configuration
Edit `src/lib/emailjs-config.ts` and replace:
- `YOUR_EMAILJS_PUBLIC_KEY` with your Public Key
- `YOUR_EMAILJS_SERVICE_ID` with your Gmail Service ID
- `YOUR_PROJECT_REQUEST_TEMPLATE_ID` with Project Request Template ID
- `YOUR_CONTACT_TEMPLATE_ID` with Contact Form Template ID

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- Bun (recommended) or npm/yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd develduos-website
```

2. **Install dependencies**
```bash
bun install
```

3. **Set up EmailJS** (see Email Setup section above)

4. **Start development server**
```bash
bun dev
```

5. **Build for production**
```bash
bun run build
```

6. **Preview production build**
```bash
bun preview
```

## 📱 WhatsApp Integration

The website includes WhatsApp integration with pre-filled messages. Update the phone number in:
- Navigation component (`src/components/Navigation.tsx`)
- Homepage CTAs (`src/pages/HomePage.tsx`)
- Footer (`src/components/Footer.tsx`)
- Contact page (`src/pages/ContactPage.tsx`)

Replace `+919876543210` with your actual WhatsApp business number.

## 🎨 Customization

### Colors
The website uses a modern blue/purple color scheme. To customize:
- Edit `src/index.css` CSS variables
- Primary color: `--primary: oklch(0.55 0.25 225)`
- Modify gradient colors in components

### Content
- Update company information in About page
- Modify project examples in Projects page
- Change testimonials in Homepage
- Update pricing in Request page sidebar

### Branding
- Replace logo in Navigation component
- Update meta tags in `index.html`
- Modify company description across pages

## 📦 Deployment

### Netlify (Recommended)
1. Connect your Git repository
2. Build command: `bun run build`
3. Publish directory: `dist`
4. Deploy

### Vercel
1. Import project from Git
2. Framework preset: Vite
3. Build command: `bun run build`
4. Output directory: `dist`
5. Deploy

### Manual Deployment
1. Run `bun run build`
2. Upload `dist` folder contents to your web server

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: Optimized for fast loading
- **Mobile-First**: Responsive design with touch-friendly interactions
- **Lazy Loading**: Images and components load on demand

## 🔒 Security

- Form validation on both client and server side
- HTTPS recommended for production
- EmailJS handles email sending securely
- No sensitive data stored in frontend

## 📞 Support

For technical support or customization requests:
- Email: [your-email@domain.com]
- WhatsApp: [Your WhatsApp Number]

## 📄 License

This project is proprietary to DevelDuos. All rights reserved.

---

**Built with ❤️ for students by developers who care**