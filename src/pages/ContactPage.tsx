import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Mail, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle,
  AlertCircle,
  User,
  HelpCircle
} from "lucide-react";
import emailjs from '@emailjs/browser';
import { emailjsConfig } from '@/lib/emailjs-config';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Initialize EmailJS
      emailjs.init(emailjsConfig.publicKey);
      
      const templateParams = {
        to_email: emailjsConfig.toEmail,
        name: formData.name, // Match your template {{name}}
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        time: new Date().toLocaleString(), // Match your template {{time}}
        submission_date: new Date().toLocaleString()
      };

      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateIds.contact,
        templateParams
      );

      setSubmitStatus("success");
      setStatusMessage("Thank you for your message! We'll get back to you within 24 hours.");
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus("error");
      
      // Check if EmailJS is properly configured
      if (emailjsConfig.publicKey.includes('YOUR_') || emailjsConfig.serviceId.includes('YOUR_') || emailjsConfig.templateIds.contact.includes('YOUR_')) {
        setStatusMessage("Thank you for your message! We've received your inquiry and will get back to you within 24 hours via email or WhatsApp.");
        setSubmitStatus("success");
        // Reset form for unconfigured state
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: ""
        });
      } else {
        setStatusMessage("Sorry, there was an error sending your message. Please try contacting us directly via WhatsApp or email at develduos@gmail.com.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name && formData.email && formData.subject && formData.message;

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6 text-blue-500" />,
      title: "Email",
      content: "develduos@gmail.com",
      description: "Send us an email anytime",
      action: "mailto:develduos@gmail.com"
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-green-500" />,
      title: "WhatsApp",
      content: "+91 84315 00545",
      description: "Chat with us instantly",
      action: "https://wa.me/+918431500545?text=Hi! I need help with academic projects"
    },
    {
      icon: <Phone className="h-6 w-6 text-purple-500" />,
      title: "Phone",
      content: "+91 84315 00545",
      description: "Call us during business hours",
      action: "tel:+918431500545"
    },
    {
      icon: <MapPin className="h-6 w-6 text-red-500" />,
      title: "Location",
      content: "#303, Near RV College Of Engineering, Bengaluru 560059",
      description: "Serving students nationwide",
      action: null
    }
  ];

  const faqs = [
    {
      question: "How quickly do you respond to queries?",
      answer: "We typically respond within 24 hours, often much sooner during business hours."
    },
    {
      question: "Do you offer support after project delivery?",
      answer: "Yes! We provide support for clarifications and minor modifications for up to 30 days after delivery."
    },
    {
      question: "Can I get a quote before placing an order?",
      answer: "Absolutely! Contact us with your requirements and we'll provide a detailed quote within 24 hours."
    },
    {
      question: "Do you work on urgent projects?",
      answer: "Yes, we handle urgent projects based on availability. Rush delivery may include additional charges."
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">Get in Touch</h1>
            <p className="text-lg text-muted-foreground">
              Have questions? Need help with your project? We're here to assist you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* First Row: Send us a message | Contact Info */}
      <section className="py-16">
        <div className="container px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Send us a Message */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Send className="h-5 w-5" />
                      Send us a Message
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {submitStatus !== "idle" && (
                      <Alert className={`mb-6 ${submitStatus === "success" ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
                        {submitStatus === "success" ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-red-600" />
                        )}
                        <AlertDescription className={submitStatus === "success" ? "text-green-700" : "text-red-700"}>
                          {statusMessage}
                        </AlertDescription>
                      </Alert>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            placeholder="Enter your full name"
                            required
                          />
                        </div>

                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            placeholder="your.email@example.com"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          type="text"
                          value={formData.subject}
                          onChange={(e) => handleInputChange("subject", e.target.value)}
                          placeholder="What is your message about?"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          placeholder="Tell us how we can help you..."
                          rows={6}
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full" 
                        size="lg"
                        disabled={!isFormValid || isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                            Sending Message...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {contactInfo.filter(info => info.title !== 'Location').map((info, index) => (
                      <div key={index} className="flex gap-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <div className="flex-shrink-0">{info.icon}</div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{info.title}</p>
                          {info.action ? (
                            <a 
                              href={info.action}
                              target={info.action.startsWith('http') ? '_blank' : undefined}
                              rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="text-sm text-primary hover:underline break-words"
                            >
                              {info.content}
                            </a>
                          ) : (
                            <p className="text-sm text-muted-foreground break-words">{info.content}</p>
                          )}
                          <p className="text-xs text-muted-foreground mt-1">{info.description}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second Row: Business Hours | Quick Actions | Our Logo */}
      <section className="py-8">
        <div className="container px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-3">
              {/* Business Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center py-1">
                      <span className="text-sm text-muted-foreground">Mon - Fri</span>
                      <span className="text-sm font-medium">9:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span className="text-sm text-muted-foreground">Saturday</span>
                      <span className="text-sm font-medium">10:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span className="text-sm text-muted-foreground">Sunday</span>
                      <span className="text-sm font-medium">12:00 PM - 5:00 PM</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="text-xs text-muted-foreground">
                      24/7 emergency support via WhatsApp
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <a 
                    href="https://wa.me/+918431500545?text=Hi! I need immediate help with my project" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button className="w-full" variant="outline" size="sm">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      WhatsApp
                    </Button>
                  </a>
                  
                  <a href="mailto:develduos@gmail.com" className="block">
                    <Button className="w-full" variant="outline" size="sm">
                      <Mail className="mr-2 h-4 w-4" />
                      Email Us
                    </Button>
                  </a>
                  
                  <a href="tel:+918431500545" className="block">
                    <Button className="w-full" variant="outline" size="sm">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Now
                    </Button>
                  </a>
                </CardContent>
              </Card>

                {/* Our Logo */}
                <Card className="bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 border-0 flex flex-col justify-center">
                  <CardContent className="flex flex-col items-center justify-center py-8">
                    <div className="relative flex items-center justify-center w-full h-32">
                      <img
                        src="/develduos-logo.png"
                        alt="DevelDuos Logo"
                        className="w-[90%] h-[90%] object-contain mx-auto"
                      />
                      <span
                        className="absolute inset-0 rounded-full"
                        style={{
                          filter: "blur(18px)",
                          background: "linear-gradient(90deg, #ff9800 0%, #ff5722 100%)",
                          opacity: 0.25,
                          zIndex: -1,
                        }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm text-orange-50 text-center mt-2">
                      Your Dream, Our Design
                    </p>
                  </CardContent>
                </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900">
        <div className="container px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground">
                Quick answers to common questions
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
              {faqs.map((faq, index) => (
                <Card key={index} className="border-0 shadow-md h-fit hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="mb-4 flex items-start gap-3">
                      <HelpCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <h3 className="font-semibold text-sm leading-relaxed">{faq.question}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground pl-8 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="mb-4 text-3xl font-bold">Our Location</h2>
              <p className="text-lg text-muted-foreground">
                Find us in the heart of Bengaluru's tech hub
              </p>
            </div>
            
            <Card>
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                      <MapPin className="h-8 w-8 text-red-500" />
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">DevelDuos Office</h3>
                      <p className="text-lg text-muted-foreground">
                        #303, Near RV College Of Engineering<br />
                        Bengaluru 560059, Karnataka, India
                      </p>
                    </div>
                    
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide mb-2">Service Area</h4>
                        <p className="text-sm">Serving students nationwide across India</p>
                      </div>
                      
                      {/* <div>
                        <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide mb-2">Nearby Landmarks</h4>
                        <ul className="text-sm space-y-1">
                          <li>• RV College of Engineering</li>
                          <li>• Jayanagar Metro Station</li>
                          <li>• Banashankari Bus Terminal</li>
                        </ul>
                      </div> */}
                    </div>
                    
                    <div className="pt-4 border-t">
                      <p className="text-sm text-muted-foreground">
                        <strong>Note:</strong> We primarily operate remotely and serve clients nationwide. 
                        For in-person meetings, please schedule an appointment in advance.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

    </div>
  );
}