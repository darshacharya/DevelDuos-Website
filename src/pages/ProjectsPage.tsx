import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  Code, 
  Database, 
  Globe, 
  Smartphone, 
  Cpu, 
  FileText,
  ArrowRight,
  Star
} from "lucide-react";
import { Link } from "react-router-dom";

export function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [selectedTechnology, setSelectedTechnology] = useState("all");

  const projects = [
    {
      id: 1,
      title: "E-Commerce Website with Payment Integration",
      domain: "Web Development",
      course: "B.Tech CS",
      technology: "React, Node.js, MongoDB",
      price: "₹3,500",
      rating: 4.9,
      reviews: 23,
      description: "Complete e-commerce solution with user authentication, product management, and payment gateway integration.",
      features: ["Responsive Design", "Payment Gateway", "Admin Panel", "Email Notifications"]
    },
    {
      id: 2,
      title: "Student Management System",
      domain: "Software Development",
      course: "BCA",
      technology: "Java, MySQL",
      price: "₹2,800",
      rating: 4.8,
      reviews: 31,
      description: "Comprehensive student management system with attendance tracking, grade management, and reporting.",
      features: ["Attendance Tracking", "Grade Management", "Reports", "Multi-user Access"]
    },
    {
      id: 3,
      title: "Machine Learning Stock Price Predictor",
      domain: "AI/ML",
      course: "B.Tech CS",
      technology: "Python, TensorFlow, Pandas",
      price: "₹4,200",
      rating: 4.9,
      reviews: 18,
      description: "Advanced ML model for stock price prediction using historical data and technical indicators.",
      features: ["Real-time Data", "Multiple Algorithms", "Performance Metrics", "Visualization"]
    },
    {
      id: 4,
      title: "Library Management System",
      domain: "Database Management",
      course: "BSc IT",
      technology: "PHP, MySQL",
      price: "₹2,200",
      rating: 4.7,
      reviews: 45,
      description: "Digital library system with book catalog, member management, and borrowing tracking.",
      features: ["Book Catalog", "Member Management", "Due Date Tracking", "Fine Calculation"]
    },
    {
      id: 5,
      title: "Mobile Food Delivery App",
      domain: "Mobile Development",
      course: "BCA",
      technology: "React Native, Firebase",
      price: "₹3,800",
      rating: 4.8,
      reviews: 27,
      description: "Cross-platform mobile app for food ordering with real-time tracking and payment integration.",
      features: ["Real-time Tracking", "Payment Integration", "Push Notifications", "Rating System"]
    },
    {
      id: 6,
      title: "Hospital Management System",
      domain: "Software Development",
      course: "Diploma IT",
      technology: "C#, SQL Server",
      price: "₹2,600",
      rating: 4.6,
      reviews: 38,
      description: "Complete hospital management solution with patient records, appointment scheduling, and billing.",
      features: ["Patient Records", "Appointment Scheduling", "Billing System", "Medical History"]
    },
    {
      id: 7,
      title: "Online Banking System",
      domain: "Web Development",
      course: "B.Tech CS",
      technology: "Angular, Spring Boot, PostgreSQL",
      price: "₹4,500",
      rating: 4.9,
      reviews: 15,
      description: "Secure online banking platform with account management, transactions, and security features.",
      features: ["Account Management", "Fund Transfer", "Transaction History", "Security Features"]
    },
    {
      id: 8,
      title: "Image Recognition System",
      domain: "AI/ML",
      course: "BSc CS",
      technology: "Python, OpenCV, TensorFlow",
      price: "₹3,200",
      rating: 4.7,
      reviews: 22,
      description: "AI-powered image recognition system for object detection and classification.",
      features: ["Object Detection", "Image Classification", "Real-time Processing", "Accuracy Metrics"]
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technology.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = selectedDomain === "all" || project.domain === selectedDomain;
    const matchesCourse = selectedCourse === "all" || project.course === selectedCourse;
    const matchesTechnology = selectedTechnology === "all" || 
                             project.technology.toLowerCase().includes(selectedTechnology.toLowerCase());
    
    return matchesSearch && matchesDomain && matchesCourse && matchesTechnology;
  });

  const domains = ["all", "Web Development", "Software Development", "AI/ML", "Mobile Development", "Database Management"];
  const courses = ["all", "B.Tech CS", "BCA", "BSc IT", "BSc CS", "Diploma IT"];
  const technologies = ["all", "React", "Java", "Python", "PHP", "C#", "Angular"];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">Browse Projects</h1>
            <p className="text-lg text-muted-foreground">
              Discover ready-to-submit projects across various domains and technologies
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8">
        <div className="container px-4">
          <div className="rounded-lg border bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <Filter className="h-5 w-5" />
              <h2 className="text-lg font-semibold">Filter Projects</h2>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              
              <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Domain" />
                </SelectTrigger>
                <SelectContent>
                  {domains.map(domain => (
                    <SelectItem key={domain} value={domain}>
                      {domain === "all" ? "All Domains" : domain}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map(course => (
                    <SelectItem key={course} value={course}>
                      {course === "all" ? "All Courses" : course}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedTechnology} onValueChange={setSelectedTechnology}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Technology" />
                </SelectTrigger>
                <SelectContent>
                  {technologies.map(tech => (
                    <SelectItem key={tech} value={tech}>
                      {tech === "all" ? "All Technologies" : tech}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedDomain("all");
                  setSelectedCourse("all");
                  setSelectedTechnology("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-16">
        <div className="container px-4">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-muted-foreground">
              {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
            </p>
          </div>
          
          {filteredProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">No projects found matching your criteria.</p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedDomain("all");
                  setSelectedCourse("all");
                  setSelectedTechnology("all");
                }}
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="mb-2 text-lg leading-tight">{project.title}</CardTitle>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="secondary" className="text-xs">{project.domain}</Badge>
                          <Badge variant="outline" className="text-xs">{project.course}</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">{project.price}</p>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{project.rating}</span>
                          <span>({project.reviews})</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">{project.description}</p>
                    
                    <div className="mb-4">
                      <p className="mb-2 text-sm font-medium">Technologies:</p>
                      <Badge variant="outline" className="text-xs">{project.technology}</Badge>
                    </div>
                    
                    <div className="mb-4">
                      <p className="mb-2 text-sm font-medium">Key Features:</p>
                      <div className="flex flex-wrap gap-1">
                        {project.features.slice(0, 3).map((feature, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {project.features.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{project.features.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Link to="/request" className="flex-1">
                        <Button className="w-full group" size="sm">
                          <span>Request Similar</span>
                          <ArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </Link>
                      <Link to="/request">
                        <Button variant="outline" size="sm">
                          Customize
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Don't see what you're looking for?</h2>
            <p className="mb-6 text-lg text-muted-foreground">
              We can create custom projects tailored to your specific requirements and academic needs.
            </p>
            <Link to="/request">
              <Button size="lg" className="group">
                <span>Request Custom Project</span>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}