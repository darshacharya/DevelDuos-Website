import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  BookOpen, 
  FileText, 
  Users, 
  Clock, 
  Star,
  Code,
  Laptop,
  Database,
  Smartphone,
  Globe,
  Cpu
} from "lucide-react";
import { Link } from "react-router-dom";

export function HomePage() {
  const services = [
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Mini Projects",
      description: "Small-scale projects for semester submissions and practical understanding",
      price: "₹1000 - ₹2,500"
    },
    {
      icon: <Laptop className="h-8 w-8 text-primary" />,
      title: "Full Projects",
      description: "Complete final year projects with documentation and implementation",
      price: "₹2,000 - ₹8,000"
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Report Writing",
      description: "Professional project reports and documentation with proper formatting",
      price: "₹500 - ₹1,500"
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Viva Guidance",
      description: "One-on-one sessions to prepare for project presentation and defense",
      price: "₹200 - ₹800"
    }
  ];

  const categories = [
    { icon: <Code className="h-6 w-6" />, name: "Engineering", count: "150+ Projects" },
    { icon: <Database className="h-6 w-6" />, name: "BCA/MCA", count: "120+ Projects" },
    { icon: <Globe className="h-6 w-6" />, name: "BSc IT/CS", count: "100+ Projects" },
    { icon: <Smartphone className="h-6 w-6" />, name: "Diploma", count: "80+ Projects" },
    { icon: <Cpu className="h-6 w-6" />, name: "AI/ML", count: "60+ Projects" },
    { icon: <FileText className="h-6 w-6" />, name: "MBA/Management", count: "40+ Projects" }
  ];

  const testimonials = [
    {
      name: "Pavan Kumar",
      course: "B.Tech Mechanical Engineering",
      content: "DevelDuos helped me complete my final year project on time. The quality was excellent and the price was very affordable for a student like me.",
      rating: 5
    },
    {
      name: "Ankitha",
      course: "B.sc(Computer Science) Final Year",
      content: "Amazing service! They not only delivered my project but also helped me understand it completely for my viva. Highly recommended!",
      rating: 5
    },
    {
      name: "Shreyas",
      course: "B.E in Computer Science",
      content: "As someone from a modest background, I was worried about project costs. DevelDuos made it affordable without compromising on quality.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-orange-900 to-black text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 via-red-600/10 to-orange-600/10" />
        <div className="container relative z-10 px-4 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-6 bg-orange-500/20 text-orange-300 border-orange-500/30">
              <Clock className="mr-2 h-4 w-4" />
              Quick Delivery • Quality Assured
            </Badge>
            
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Affordable Student Projects,{" "}
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
                Delivered With Heart
              </span>
            </h1>
            
            <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-300 md:text-xl">
              Get high-quality, customized academic projects for Engineering, BCA, BSc, and Diploma courses. 
              We help students from all backgrounds succeed with affordable solutions.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/request">
                <Button size="lg" className="group bg-orange-600 hover:bg-orange-700">
                  <span>Get a Project</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a 
                href="https://wa.me/+918431500545?text=Hi! I need help with my academic project" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="group border-slate-600 text-slate-800 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <span>WhatsApp Us</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Why Choose DevelDuos?</h2>
            <p className="text-lg text-muted-foreground">
              We understand the financial challenges students face. That's why we're committed to providing 
              high-quality academic projects at prices that won't break the bank, helping you succeed without 
              compromising your budget.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-slate-50 py-16 md:py-24 dark:bg-slate-900">
        <div className="container px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Services</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive academic project solutions tailored to your needs
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Card key={index} className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="mb-4">{service.icon}</div>
                  <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
                  <p className="mb-4 text-sm text-muted-foreground">{service.description}</p>
                  <Badge variant="secondary" className="text-xs">{service.price}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Project Categories</h2>
            <p className="text-lg text-muted-foreground">
              Browse projects by your field of study
            </p>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Link key={index} to="/projects" className="group">
                <Card className="transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="rounded-lg bg-primary/10 p-3 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {category.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">{category.count}</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 py-16 md:py-24 dark:bg-slate-900">
        <div className="container px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">What Students Say</h2>
            <p className="text-lg text-muted-foreground">
              Real feedback from students who trusted us with their projects
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="mb-4 flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="mb-4 text-sm text-muted-foreground">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.course}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">Ready to Get Started?</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Let us help you achieve your academic goals with high-quality, affordable projects.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/request">
                <Button size="lg" className="group">
                  <BookOpen className="mr-2 h-4 w-4" />
                  <span>Request a Project</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/projects">
                <Button size="lg" variant="outline">
                  Browse Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}