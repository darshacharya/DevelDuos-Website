import { Button } from "@/components/ui/button";
import { 
  Code, 
  Mail, 
  MessageSquare, 
  Phone, 
  Heart,
  BookOpen,
  Users,
  FileText,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Projects", href: "/projects" },
    { name: "Request Project", href: "/request" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" }
  ];

  const services = [
    { name: "Mini Projects", icon: <Code className="h-4 w-4" /> },
    { name: "Full Projects", icon: <BookOpen className="h-4 w-4" /> },
    { name: "Report Writing", icon: <FileText className="h-4 w-4" /> },
    { name: "Viva Guidance", icon: <Users className="h-4 w-4" /> }
  ];

  const contactInfo = [
    { 
      icon: <Mail className="h-4 w-4" />, 
      text: "develduos@gmail.com",
      href: "mailto:develduos@gmail.com"
    },
    { 
      icon: <MessageSquare className="h-4 w-4" />, 
      text: "WhatsApp Support",
      href: "https://wa.me/+918431500545?text=Hi! I need help with academic projects"
    },
    { 
      icon: <Phone className="h-4 w-4" />, 
      text: "+91 84315 00545",
      href: "tel:+918431500545"
    }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img 
                src="/develduos-logo.png" 
                alt="DevelDuos Logo" 
                className="h-8 w-8 object-contain"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-orange-400 via-orange-300 to-orange-500 bg-clip-text text-transparent">
                DevelDuos
              </span>
            </Link>
            
            <p className="text-slate-300 mb-6 max-w-md">
              Empowering students with affordable, high-quality academic projects. 
              We believe every student deserves access to excellent educational support, 
              regardless of their financial background.
            </p>
            
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Heart className="h-4 w-4 text-red-400" />
              <span>Made with love for students across India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-slate-300 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name} className="flex items-center gap-2">
                  <span className="text-blue-400">{service.icon}</span>
                  <span className="text-slate-300 text-sm">{service.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
              <div className="space-y-3">
                {contactInfo.map((contact, index) => (
                  <a
                    key={index}
                    href={contact.href}
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                  >
                    <span className="text-orange-400">{contact.icon}</span>
                    <span className="text-sm">{contact.text}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Business Hours</h3>
              <div className="space-y-2 text-sm text-slate-300">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>12:00 PM - 5:00 PM</span>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-700 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3 w-3" />
                    <span>24/7 WhatsApp support for urgent needs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Ready to Start Your Project?</h3>
            <p className="text-slate-300 mb-6 max-w-md mx-auto">
              Join hundreds of students who have achieved their academic goals with our help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/request">
                <Button size="lg" className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Request Project
                </Button>
              </Link>
              <a 
                href="https://wa.me/+918431500545?text=Hi! I want to know more about your services" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button size="lg" variant="outline" className="border-slate-600 text-slate-400 hover:bg-slate-800 hover:text-white">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Chat with Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700 bg-slate-800">
        <div className="container px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-slate-400">
              <p>&copy; {currentYear} DevelDuos. All rights reserved.</p>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <span>Made for students, by developers who care</span>
              <div className="flex items-center gap-1">
                <Heart className="h-3 w-3 text-red-400" />
                <span className="text-xs">Student-first approach</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}