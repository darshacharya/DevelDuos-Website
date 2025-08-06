import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Target, 
  Users, 
  GraduationCap, 
  Star,
  TrendingUp,
  Award,
  BookOpen,
  Lightbulb,
  HandHeart,
  Shield,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";

export function AboutPage() {
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Compassion First",
      description: "We understand the financial struggles students face and are committed to making quality education accessible to everyone."
    },
    {
      icon: <Star className="h-8 w-8 text-yellow-500" />,
      title: "Quality Excellence",
      description: "Every project is crafted with attention to detail, ensuring it meets academic standards and helps students learn."
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      title: "Academic Integrity",
      description: "We provide educational support that helps students understand concepts while maintaining academic honesty."
    },
    {
      icon: <HandHeart className="h-8 w-8 text-purple-500" />,
      title: "Student-Centric",
      description: "Every decision we make is based on what's best for the student's learning journey and financial well-being."
    }
  ];

  const achievements = [
    { number: "20+", label: "Projects Delivered", icon: <BookOpen className="h-6 w-6" /> },
    { number: "20+", label: "Happy Students", icon: <GraduationCap className="h-6 w-6" /> },
    { number: "100%", label: "Success Rate", icon: <TrendingUp className="h-6 w-6" /> },
    { number: "24hrs", label: "Response Time", icon: <Clock className="h-6 w-6" /> }
  ];

  const team = [
    {
      name: "Sudarshan Acharya",
      role: "Founder & Lead Developer",
      education: "M.Tech in Information Technology, RV College of Engineering",
      experience: "Developing experience",
      story: "Started DevelDuos after experiencing the struggle of tight academic schedule, lack of tech exposure, and high cost services during engineering studies."
    },
    {
      name: "Shreyas Bharadwaj",
      role: "Technical Coordinator",
      education: "MCA, BIT Bengaluru",
      experience: "2+ years in academic project guidance and development",
      story: "Passionate about helping students understand complex technical concepts through practical implementation."
    },
    {
      name: "Santhosh M",
      role: "Technical Coordinator",
      education: "M.Tech, UVCE Bengaluru",
      experience: "Frontend development and project management",
      story: "Driven by a passion for simplifying complex technical concepts through hands-on implementation for students."
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 via-orange-900 to-black text-white py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-6 bg-orange-500/20 text-orange-300 border-orange-500/30">
              <Heart className="mr-2 h-4 w-4" />
              Our Story
            </Badge>
            
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Empowering Students Through{" "}
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
                Affordable Education
              </span>
            </h1>
            
            <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-300">
              DevelDuos was born from a simple belief: quality education should be accessible to every student, 
              regardless of their financial background.
            </p>
          </div>
        </div>
      </section>

      {/* Founder's Story */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-6 text-3xl font-bold md:text-4xl">The Story Behind DevelDuos</h2>
                <div className="space-y-4 text-muted-foreground text-justify">
                  <p>
                  I'm Sudarshan Acharya, the founder of DevelDuos — and like many of you, I've been through the struggle.
                  </p>
                    <ul className="list-disc pl-6 space-y-2">
                    <li>⏳ Tight academic schedule</li>
                    <li>🧩 Lack of real-world tech exposure</li>
                    <li>💰 Expensive project services out of reach</li>
                    </ul>
                  <p>
                  I wasn't someone with years of experience or deep pockets — just a student trying to make it through with determination and limited resources. That experience stayed with me, even as I stepped into the software industry and started building my career.
                  </p>
                  
                  
                  <p>
                  What started as a small initiative to help a few students in my circle quickly grew into something bigger. Word spread. The demand for affordable, high-quality, and personalized project support became clear. And so, DevelDuos evolved into a dedicated student-first startup.
                  </p>
                  
                  <p>
                  At DevelDuos, we don't just deliver projects. We build confidence, inspire learning, and stand by students who dare to dream big — even on a small budget.
                  </p>
                </div>
                <div className="mt-8">
                  <p className="text-lg font-semibold">- Sudarshan Acharya</p>
                  <p className="text-sm text-muted-foreground">Founder, DevelDuos</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="rounded-lg bg-blue-500/10 p-3">
                        <Lightbulb className="h-8 w-8 text-blue-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold">The Vision</h3>
                        <p className="text-sm text-muted-foreground">Born from necessity</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      "Every student deserves access to quality education support, regardless of their economic background."
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="rounded-lg bg-green-500/10 p-3">
                        <Target className="h-8 w-8 text-green-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold">The Mission</h3>
                        <p className="text-sm text-muted-foreground">Making education accessible</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      "To democratize access to quality academic project assistance through affordable pricing and genuine care."
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-slate-50 py-16 md:py-24 dark:bg-slate-900">
        <div className="container px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Values</h2>
              <p className="text-lg text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
              {values.map((value, index) => (
                <Card key={index} className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="mb-4">{value.icon}</div>
                    <h3 className="mb-2 text-xl font-semibold">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Impact</h2>
              <p className="text-lg text-muted-foreground">
                Numbers that reflect our commitment to student success
              </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-4">
              {achievements.map((achievement, index) => (
                <Card key={index} className="text-center border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="mb-4 flex justify-center text-primary">
                      {achievement.icon}
                    </div>
                    <div className="mb-2 text-3xl font-bold text-primary">{achievement.number}</div>
                    <p className="text-sm text-muted-foreground">{achievement.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-slate-50 py-16 md:py-24 dark:bg-slate-900">
        <div className="container px-4">
          <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Meet Our Team</h2>
          <p className="text-lg text-muted-foreground">
            Passionate educators and developers dedicated to student success
          </p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {team.map((member, index) => (
            <Card key={index} className="border-0 shadow-lg h-full flex flex-col">
          <CardContent className="p-6 flex flex-col flex-1">
            <div className="mb-4">
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-primary font-medium">{member.role}</p>
            </div>
            
            <div className="mb-4 space-y-2">
              <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{member.education}</span>
              </div>
              <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{member.experience}</span>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground">{member.story}</p>
          </CardContent>
            </Card>
          ))}
        </div>
          </div>
        </div>
      </section>

      {/* Social Impact */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">Our Social Impact</h2>
              <div className="mx-auto max-w-2xl space-y-4 text-lg text-muted-foreground">
                <p>
                  At DevelDuos, we believe education should be a bridge to opportunity, not a financial burden. 
                  We've seen students from rural areas, first-generation college goers, and those facing 
                  economic hardships achieve their dreams with our support.
                </p>
                <p>
                  Every affordable project we deliver is a step towards breaking the cycle of educational 
                  inequality. We're not just providing services – we're investing in India's future by 
                  ensuring talented students have the resources they need to succeed.
                </p>
                <p className="font-semibold text-foreground">
                  "Education is the most powerful weapon which you can use to change the world." - Nelson Mandela
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 py-16 text-white">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-6 text-3xl font-bold">Join Our Mission</h2>
            <p className="mb-8 text-lg opacity-90">
              Ready to achieve your academic goals without breaking the bank? Let's work together to 
              make your project dreams a reality.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/request">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Start Your Project
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}