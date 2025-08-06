import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Send, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  Clock, 
  DollarSign,
  Phone,
  MessageSquare
} from "lucide-react";
import emailjs from '@emailjs/browser';
import { emailjsConfig } from '@/lib/emailjs-config';

export function RequestPage() {
  const [formData, setFormData] = useState({
    studentName: "",
    course: "",
    branch: "",
    phoneNumber: "",
    whatsappNumber: "",
    budgetRange: "",
    deadline: "",
    customRequirements: ""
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
        from_name: formData.studentName,
        student_name: formData.studentName,
        course: formData.course,
        branch: formData.branch,
        phone_number: formData.phoneNumber,
        whatsapp_number: formData.whatsappNumber || formData.phoneNumber,
        budget_range: formData.budgetRange,
        deadline: formData.deadline,
        custom_requirements: formData.customRequirements,
        submission_date: new Date().toLocaleString()
      };

      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateIds.projectRequest,
        templateParams
      );

      setSubmitStatus("success");
      setStatusMessage("Your project request has been submitted successfully! We'll contact you within 24 hours.");
      
      // Reset form
      setFormData({
        studentName: "",
        course: "",
        branch: "",
        phoneNumber: "",
        whatsappNumber: "",
        budgetRange: "",
        deadline: "",
        customRequirements: ""
      });
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus("error");
      
      // Check if EmailJS is properly configured
      if (emailjsConfig.publicKey.includes('YOUR_') || emailjsConfig.serviceId.includes('YOUR_')) {
        setStatusMessage("Email service is not configured yet. Please contact us directly via WhatsApp or email at develduos@gmail.com");
      } else {
        setStatusMessage("Sorry, there was an error submitting your request. Please try contacting us directly via WhatsApp or email.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.studentName && 
                     formData.course && 
                     formData.phoneNumber && 
                     formData.budgetRange && 
                     formData.deadline && 
                     formData.customRequirements;

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">Request a Project</h1>
            <p className="text-lg text-muted-foreground">
              Tell us about your requirements and we'll create the perfect project for you
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Project Request Form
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
                      {/* Personal Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Personal Information</h3>
                        
                        <div>
                          <Label htmlFor="studentName">Student Name *</Label>
                          <Input
                            id="studentName"
                            type="text"
                            value={formData.studentName}
                            onChange={(e) => handleInputChange("studentName", e.target.value)}
                            placeholder="Enter your full name"
                            required
                          />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <Label htmlFor="course">Course *</Label>
                            <Select value={formData.course} onValueChange={(value) => handleInputChange("course", value)}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your course" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="btech">B.Tech</SelectItem>
                                <SelectItem value="bca">BCA</SelectItem>
                                <SelectItem value="mca">MCA</SelectItem>
                                <SelectItem value="bsc-it">BSc IT</SelectItem>
                                <SelectItem value="bsc-cs">BSc Computer Science</SelectItem>
                                <SelectItem value="diploma">Diploma</SelectItem>
                                <SelectItem value="mba">MBA</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label htmlFor="branch">Branch/Specialization</Label>
                            <Input
                              id="branch"
                              type="text"
                              value={formData.branch}
                              onChange={(e) => handleInputChange("branch", e.target.value)}
                              placeholder="e.g., Computer Science, IT"
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <Label htmlFor="phoneNumber">Phone Number *</Label>
                            <Input
                              id="phoneNumber"
                              type="tel"
                              value={formData.phoneNumber}
                              onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                              placeholder="+91 9876543210"
                              required
                            />
                          </div>

                          <div>
                            <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                            <Input
                              id="whatsappNumber"
                              type="tel"
                              value={formData.whatsappNumber}
                              onChange={(e) => handleInputChange("whatsappNumber", e.target.value)}
                              placeholder="+91 9876543210 (if different)"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Project Details */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Project Requirements</h3>
                        
                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <Label htmlFor="budgetRange">Budget Range *</Label>
                            <Select value={formData.budgetRange} onValueChange={(value) => handleInputChange("budgetRange", value)}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your budget" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="500-1000">₹500 - ₹1,000</SelectItem>
                                <SelectItem value="1000-2500">₹1,000 - ₹2,500</SelectItem>
                                <SelectItem value="2500-5000">₹2,500 - ₹5,000</SelectItem>
                                <SelectItem value="5000-8000">₹5,000 - ₹8,000</SelectItem>
                                <SelectItem value="8000+">₹8,000+</SelectItem>
                                <SelectItem value="flexible">Flexible</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label htmlFor="deadline">Project Deadline *</Label>
                            <Input
                              id="deadline"
                              type="date"
                              value={formData.deadline}
                              onChange={(e) => handleInputChange("deadline", e.target.value)}
                              min={new Date().toISOString().split('T')[0]}
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="customRequirements">Project Requirements *</Label>
                          <Textarea
                            id="customRequirements"
                            value={formData.customRequirements}
                            onChange={(e) => handleInputChange("customRequirements", e.target.value)}
                            placeholder="Please describe your project requirements in detail. Include:
• Project type (web application, mobile app, desktop software, etc.)
• Technologies you prefer or are required to use
• Key features and functionality needed
• Any specific college guidelines or requirements
• Documentation needs (report, presentation, etc.)
• Any additional services needed (viva preparation, deployment, etc.)"
                            rows={8}
                            required
                          />
                        </div>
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
                            Submitting Request...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Submit Project Request
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Process */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Our Process
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                        1
                      </div>
                      <div>
                        <p className="font-medium">Submit Request</p>
                        <p className="text-sm text-muted-foreground">Fill out the form with your requirements</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                        2
                      </div>
                      <div>
                        <p className="font-medium">Quote & Discussion</p>
                        <p className="text-sm text-muted-foreground">We'll contact you within 24 hours</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                        3
                      </div>
                      <div>
                        <p className="font-medium">Development</p>
                        <p className="text-sm text-muted-foreground">We create your project with regular updates</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                        4
                      </div>
                      <div>
                        <p className="font-medium">Delivery</p>
                        <p className="text-sm text-muted-foreground">Complete project with documentation</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5" />
                      Need Help?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Have questions about your project? Contact us directly for instant support.
                    </p>
                    
                    <div className="space-y-2">
                      <a 
                        href="https://wa.me/+918431500545?text=Hi! I have questions about requesting a project" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Button className="w-full" variant="outline">
                          <MessageSquare className="mr-2 h-4 w-4" />
                          WhatsApp Support
                        </Button>
                      </a>
                      
                      <a href="mailto:develduos@gmail.com" className="block">
                        <Button className="w-full" variant="outline">
                          <Send className="mr-2 h-4 w-4" />
                          Email Us
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Pricing Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Pricing Guide
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Mini Projects</span>
                      <Badge variant="secondary">₹500 - ₹2,000</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Full Projects</span>
                      <Badge variant="secondary">₹2,000 - ₹8,000</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Reports Only</span>
                      <Badge variant="secondary">₹300 - ₹1,500</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Viva Preparation</span>
                      <Badge variant="secondary">₹200 - ₹800</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Final pricing depends on complexity and requirements
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}