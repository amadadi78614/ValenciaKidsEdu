import { useState } from "react";
import { ArrowLeft, Users, Target, Award, Heart, Star, BookOpen, Globe, Shield, Zap, ChevronRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

export default function About() {
  const [activeTeamMember, setActiveTeamMember] = useState(0);

  const stats = [
    { label: "Years of Excellence", value: "15+", icon: Award },
    { label: "Happy Students", value: "850+", icon: Users },
    { label: "Success Rate", value: "98%", icon: Target },
    { label: "Awards Won", value: "12", icon: Star },
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassionate Learning",
      description: "We believe every child deserves love, care, and individual attention in their educational journey.",
      color: "text-red-500"
    },
    {
      icon: BookOpen,
      title: "Academic Excellence",
      description: "Delivering world-class CAPS curriculum education that prepares students for future success.",
      color: "text-blue-500"
    },
    {
      icon: Globe,
      title: "Global Mindset",
      description: "Preparing students to be global citizens with multilingual capabilities and cultural awareness.",
      color: "text-green-500"
    },
    {
      icon: Shield,
      title: "Safe Environment",
      description: "Creating a secure, nurturing space where children can learn, grow, and thrive confidently.",
      color: "text-purple-500"
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "Leveraging cutting-edge technology and interactive learning methods for engaging education.",
      color: "text-yellow-500"
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Building strong partnerships with families and the local community for holistic development.",
      color: "text-indigo-500"
    },
  ];

  const teamMembers = [
    {
      name: "Mrs. Sarah Williams",
      role: "Principal & Educational Director",
      qualifications: "M.Ed, B.Ed (Honours), 20+ years experience",
      description: "Passionate about educational excellence and student development. Leads VIP School's vision of world-class primary education.",
      specialties: ["Educational Leadership", "CAPS Curriculum", "Child Development"],
      image: "👩‍🏫"
    },
    {
      name: "Mr. David Mbeki",
      role: "Deputy Principal & Academic Coordinator",
      qualifications: "B.Ed (Primary), Advanced Certificate in Education Management",
      description: "Expert in curriculum development and academic standards. Ensures exceptional learning outcomes for all students.",
      specialties: ["Academic Planning", "Teacher Development", "Assessment"],
      image: "👨‍🏫"
    },
    {
      name: "Ms. Thandiwe Nkomo",
      role: "Head of Foundation Phase",
      qualifications: "B.Ed (Foundation Phase), Certificate in Early Childhood Development",
      description: "Specialist in early childhood education with expertise in Grade R-3 development and learning methodologies.",
      specialties: ["Foundation Phase", "Early Learning", "Play-based Education"],
      image: "👩‍🎓"
    },
    {
      name: "Mrs. Lisa van der Merwe",
      role: "Technology Integration Specialist",
      qualifications: "B.Sc (Computer Science), Certificate in Educational Technology",
      description: "Leading digital transformation in education. Creates innovative tech-enhanced learning experiences.",
      specialties: ["EdTech", "Digital Learning", "Innovation"],
      image: "👩‍💻"
    },
  ];

  const achievements = [
    {
      year: "2024",
      title: "Provincial Excellence Award",
      description: "Recognized as the Top Primary School in Mpumalanga Province for academic achievement and innovation."
    },
    {
      year: "2023",
      title: "Digital Innovation Leader",
      description: "First primary school in South Africa to implement full AI-powered personalized learning systems."
    },
    {
      year: "2022",
      title: "Community Impact Award",
      description: "Honored for outstanding community service and parent engagement programs."
    },
    {
      year: "2021",
      title: "CAPS Curriculum Pioneer",
      description: "Selected as pilot school for advanced CAPS curriculum implementation and best practice development."
    },
  ];

  const facilities = [
    "State-of-the-art Smart Classrooms with Interactive Whiteboards",
    "Fully Equipped Computer Lab with Latest Technology",
    "Modern Science Laboratory for Hands-on Learning",
    "Extensive Library with Digital Learning Resources",
    "Multi-purpose Sports Hall and Outdoor Play Areas",
    "Secure Campus with 24/7 Monitoring Systems",
    "Healthy Nutrition Center and Dining Facilities",
    "Art and Music Studios for Creative Expression",
    "Medical Center with Qualified Nursing Staff",
    "Parent-Teacher Conference Rooms and Admin Offices"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mr-4" data-testid="back-to-home">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">About VIP School</h1>
            <p className="text-lg text-muted-foreground">Nurturing Excellence, Inspiring Innovation, Building Tomorrow's Leaders</p>
          </div>
        </div>

        {/* Hero Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="mission" className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-8">
            <TabsTrigger value="mission" data-testid="tab-mission">Our Mission</TabsTrigger>
            <TabsTrigger value="values" data-testid="tab-values">Core Values</TabsTrigger>
            <TabsTrigger value="team" data-testid="tab-team">Our Team</TabsTrigger>
            <TabsTrigger value="achievements" data-testid="tab-achievements">Achievements</TabsTrigger>
            <TabsTrigger value="facilities" data-testid="tab-facilities">Facilities</TabsTrigger>
            <TabsTrigger value="contact" data-testid="tab-contact">Contact</TabsTrigger>
          </TabsList>

          {/* Mission Tab */}
          <TabsContent value="mission" className="space-y-8">
            <Card className="border-2 border-primary/20">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-3xl font-bold text-primary">Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <p className="text-xl text-foreground leading-relaxed max-w-4xl mx-auto">
                  At VIP School, we are dedicated to providing world-class primary education that nurtures the whole child. 
                  We create an environment where academic excellence meets emotional intelligence, where innovation drives learning, 
                  and where every student is empowered to reach their full potential.
                </p>
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="text-center p-6 bg-primary/10 rounded-xl">
                    <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-bold text-lg mb-2">Academic Excellence</h3>
                    <p className="text-muted-foreground">Delivering superior CAPS curriculum education with personalized learning approaches.</p>
                  </div>
                  <div className="text-center p-6 bg-secondary/10 rounded-xl">
                    <Heart className="h-12 w-12 text-secondary mx-auto mb-4" />
                    <h3 className="font-bold text-lg mb-2">Holistic Development</h3>
                    <p className="text-muted-foreground">Nurturing emotional, social, physical, and intellectual growth in every child.</p>
                  </div>
                  <div className="text-center p-6 bg-accent/10 rounded-xl">
                    <Zap className="h-12 w-12 text-accent mx-auto mb-4" />
                    <h3 className="font-bold text-lg mb-2">Future Readiness</h3>
                    <p className="text-muted-foreground">Preparing students with 21st-century skills for tomorrow's challenges.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Values Tab */}
          <TabsContent value="values" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Core Values</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                These fundamental principles guide everything we do at VIP School, shaping our approach to education and community.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-transparent hover:border-l-primary">
                  <CardContent className="p-6">
                    <value.icon className={`h-8 w-8 ${value.color} mb-4 group-hover:scale-110 transition-transform`} />
                    <h3 className="font-bold text-lg text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Team Tab */}
          <TabsContent value="team" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">Meet Our Expert Team</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our passionate educators bring years of experience and dedication to inspire and guide every student.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {teamMembers.map((member, index) => (
                <Card key={index} className={`cursor-pointer transition-all duration-300 ${activeTeamMember === index ? 'ring-2 ring-primary shadow-xl' : 'hover:shadow-lg'}`}
                      onClick={() => setActiveTeamMember(index)}
                      data-testid={`team-member-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="text-4xl">{member.image}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-foreground mb-1">{member.name}</h3>
                        <p className="text-primary font-semibold mb-2">{member.role}</p>
                        <p className="text-sm text-muted-foreground mb-3">{member.qualifications}</p>
                        <p className="text-foreground mb-4">{member.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {member.specialties.map((specialty, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">{specialty}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Achievements</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Recognized for excellence in education, innovation, and community impact.
              </p>
            </div>
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-6">
                      <div className="flex-shrink-0">
                        <Badge className="text-lg font-bold px-4 py-2">{achievement.year}</Badge>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                          {achievement.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
                      </div>
                      <ChevronRight className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Facilities Tab */}
          <TabsContent value="facilities" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">World-Class Facilities</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                State-of-the-art infrastructure designed to enhance learning and development.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {facilities.map((facility, index) => (
                <Card key={index} className="group hover:shadow-md transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full group-hover:scale-150 transition-transform"></div>
                      <p className="text-foreground font-medium">{facility}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">Get In Touch</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Ready to join the VIP School family? Contact us to learn more about our programs and enrollment.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center text-primary">
                    <MapPin className="mr-2 h-5 w-5" />
                    Visit Our Campus
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-semibold text-foreground">Address:</p>
                    <p className="text-muted-foreground">43 Nemezia Avenue<br />Valencia, Nelspruit, 1200<br />South Africa</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-primary" />
                    <span className="text-foreground">(013) 752-1234</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 text-primary" />
                    <span className="text-foreground">info@vipschool.co.za</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-secondary/20">
                <CardHeader>
                  <CardTitle className="flex items-center text-secondary">
                    <Clock className="mr-2 h-5 w-5" />
                    School Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday:</span>
                    <span className="text-foreground font-semibold">7:30 AM - 2:30 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Extended Care:</span>
                    <span className="text-foreground font-semibold">2:30 PM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Office Hours:</span>
                    <span className="text-foreground font-semibold">7:00 AM - 4:00 PM</span>
                  </div>
                  <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                    <p className="text-sm text-foreground font-medium">
                      🌟 Schedule a personalized tour to experience our exceptional learning environment!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}