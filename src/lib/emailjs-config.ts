// EmailJS Configuration
// To set up EmailJS for your DevelDuos website:
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Create a new service (Gmail is recommended)
// 3. Create email templates for contact and request forms
// 4. Replace the values below with your actual EmailJS credentials

export const emailjsConfig = {
  // Your actual EmailJS credentials
  publicKey: 'JRoipo-XuUBBzX1_e',
  serviceId: 'service_posu6j9',
  
  // Template IDs - your actual template IDs
  templateIds: {
    projectRequest: 'YOUR_PROJECT_REQUEST_TEMPLATE_ID', // Still need this one
    contact: 'template_ty4i4cw' // Your contact form template
  },
  
  // Email settings
  toEmail: 'develduos@gmail.com'
};

// Project Request Email Template Variables:
// {{to_email}} - Recipient email (develduos@gmail.com)
// {{from_name}} - Student name
// {{student_name}} - Student name
// {{course}} - Course selected
// {{branch}} - Branch/specialization
// {{phone_number}} - Phone number
// {{whatsapp_number}} - WhatsApp number
// {{budget_range}} - Budget range
// {{deadline}} - Project deadline
// {{custom_requirements}} - Project requirements
// {{submission_date}} - Form submission date

// Contact Form Email Template Variables:
// {{to_email}} - Recipient email (develduos@gmail.com)
// {{from_name}} - Sender name
// {{from_email}} - Sender email
// {{subject}} - Message subject
// {{message}} - Message content
// {{submission_date}} - Form submission date

/* 
SETUP INSTRUCTIONS:

1. EmailJS Account Setup:
   - Go to https://www.emailjs.com/
   - Sign up for a free account
   - Verify your email

2. Create a Service:
   - Go to 'Email Services' in your EmailJS dashboard
   - Click 'Add New Service'
   - Select 'Gmail' (recommended)
   - Connect your Gmail account (use develduos@gmail.com)
   - Note the Service ID

3. Create Email Templates:

   a) Project Request Template:
   - Go to 'Email Templates'
   - Click 'Create New Template'
   - Subject: "New Project Request from {{from_name}}"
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
   - Save and note the Template ID

   b) Contact Form Template:
   - Create another template
   - Subject: "Contact Form: {{subject}}"
   - Content:
     ```
     New contact form submission from DevelDuos website.

     From: {{from_name}} ({{from_email}})
     Subject: {{subject}}

     Message:
     {{message}}

     Submitted on: {{submission_date}}
     ```
   - Save and note the Template ID

4. Get Your Public Key:
   - Go to 'Account' > 'General'
   - Find your Public Key

5. Update this config file:
   - Replace 'YOUR_EMAILJS_PUBLIC_KEY' with your actual public key
   - Replace 'YOUR_EMAILJS_SERVICE_ID' with your Gmail service ID
   - Replace template IDs with your actual template IDs

6. Test the forms:
   - Fill out the contact or request forms on your website
   - Check if emails are received at develduos@gmail.com
*/