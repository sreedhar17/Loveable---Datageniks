import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertContactSubmissionSchema, type InsertContactSubmission } from "@shared/schema";
import { Code, Smartphone, ShoppingCart, Cloud, Brain, Package, CheckCircle2, Users, Award, Zap, MessageSquare, X, Send, ArrowRight, Menu, Moon, Sun, Star, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Github } from "lucide-react";
import heroImage from "@assets/generated_images/professional_it_team_collaboration_workspace.png";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const darkMode = localStorage.getItem("darkMode") === "true";
    setIsDark(darkMode);
    if (darkMode) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    localStorage.setItem("darkMode", String(newDarkMode));
    document.documentElement.classList.toggle("dark");
  };

  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = async (data: InsertContactSubmission) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Message sent successfully!",
          description: "We'll get back to you within 24 hours.",
        });
        form.reset();
      } else {
        throw new Error(result.error);
      }
    } catch (error: any) {
      toast({
        title: "Failed to send message",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    }
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom web applications built with cutting-edge technologies for optimal performance and user experience.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile solutions that engage users and drive business growth.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Solutions",
      description: "Scalable online stores with secure payment gateways and seamless shopping experiences.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Cloud infrastructure, migration, and optimization for enhanced scalability and reliability.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Brain,
      title: "AI & Data Analytics",
      description: "Harness the power of AI and machine learning to unlock insights from your data.",
      color: "from-indigo-500 to-blue-500",
    },
    {
      icon: Package,
      title: "PLM Services",
      description: "Product lifecycle management solutions to streamline your development processes.",
      color: "from-teal-500 to-cyan-500",
    },
  ];

  const features = [
    { icon: Users, text: "Expert Team", description: "20+ seasoned professionals" },
    { icon: Award, text: "Proven Track Record", description: "50+ successful projects" },
    { icon: Zap, text: "Fast Delivery", description: "On-time project completion" },
    { icon: CheckCircle2, text: "Quality Assured", description: "99.9% client satisfaction" },
  ];

  const process = [
    { step: "01", title: "Consultation", description: "We understand your needs and goals" },
    { step: "02", title: "Planning", description: "Strategic roadmap and architecture" },
    { step: "03", title: "Development", description: "Agile development with regular updates" },
    { step: "04", title: "Launch & Support", description: "Deployment and ongoing maintenance" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc",
      image: "",
      quote: "TechVision transformed our business with their innovative solutions. The team's expertise and dedication are unmatched.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "CTO, DataFlow Systems",
      image: "",
      quote: "Outstanding work on our cloud migration. They delivered ahead of schedule and under budget.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Founder, ShopEase",
      image: "",
      quote: "Our e-commerce platform exceeded all expectations. Sales increased by 300% in the first quarter!",
      rating: 5,
    },
  ];

  const portfolio = [
    {
      title: "FinTech Dashboard",
      category: "Web Development",
      tech: ["React", "Node.js", "PostgreSQL"],
      result: "40% increase in user engagement",
    },
    {
      title: "Health Tracking App",
      category: "Mobile Apps",
      tech: ["React Native", "Firebase", "AI/ML"],
      result: "100K+ downloads in 3 months",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Code className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                TechVision
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md transition-colors" data-testid="link-services">
                Services
              </a>
              <a href="#portfolio" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md transition-colors" data-testid="link-portfolio">
                Portfolio
              </a>
              <a href="#about" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md transition-colors" data-testid="link-about">
                About
              </a>
              <a href="#contact" className="text-sm font-medium text-foreground hover-elevate px-3 py-2 rounded-md transition-colors" data-testid="link-contact">
                Contact
              </a>
              <Button size="icon" variant="ghost" onClick={toggleDarkMode} data-testid="button-theme-toggle">
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
              <Button onClick={scrollToContact} data-testid="button-get-started">
                Get Started <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <Button size="icon" variant="ghost" onClick={toggleDarkMode} data-testid="button-theme-toggle-mobile">
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
              <Button size="icon" variant="ghost" onClick={() => setIsMenuOpen(!isMenuOpen)} data-testid="button-menu">
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col gap-2">
                <a href="#services" className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" onClick={() => setIsMenuOpen(false)} data-testid="link-services-mobile">
                  Services
                </a>
                <a href="#portfolio" className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" onClick={() => setIsMenuOpen(false)} data-testid="link-portfolio-mobile">
                  Portfolio
                </a>
                <a href="#about" className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" onClick={() => setIsMenuOpen(false)} data-testid="link-about-mobile">
                  About
                </a>
                <a href="#contact" className="px-4 py-2 text-sm font-medium hover-elevate rounded-md" onClick={() => setIsMenuOpen(false)} data-testid="link-contact-mobile">
                  Contact
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-background -z-10" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utb3BhY2l0eT0iMC4wNSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40 -z-10" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <Badge className="mb-6" variant="secondary" data-testid="badge-tagline">
                <Zap className="w-3 h-3 mr-1" /> Trusted by 50+ Companies
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" data-testid="text-hero-title">
                Transform Your Business with{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Cutting-Edge IT Solutions
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-hero-subtitle">
                We deliver innovative web development, mobile apps, cloud solutions, and AI-powered analytics that drive growth and efficiency.
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <Button size="lg" onClick={scrollToContact} className="gap-2" data-testid="button-hero-primary">
                  Start Your Project <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => setIsChatOpen(true)} className="gap-2" data-testid="button-hero-secondary">
                  <MessageSquare className="w-4 h-4" /> Talk to AI Assistant
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1" data-testid="text-stat-projects">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1" data-testid="text-stat-clients">40+</div>
                  <div className="text-sm text-muted-foreground">Happy Clients</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1" data-testid="text-stat-satisfaction">99.9%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src={heroImage} alt="Professional IT team collaboration" className="w-full h-auto" data-testid="img-hero" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-2xl opacity-20 blur-3xl" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-2xl opacity-20 blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4" variant="outline" data-testid="badge-services">
              Our Services
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-services-title">
              Comprehensive IT Solutions for Your Business
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-services-subtitle">
              From concept to deployment, we provide end-to-end technology services that drive innovation and growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="p-8 hover-elevate transition-all duration-300 group backdrop-blur-sm bg-card/80 border-card-border" data-testid={`card-service-${index}`}>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3" data-testid={`text-service-title-${index}`}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed" data-testid={`text-service-description-${index}`}>
                  {service.description}
                </p>
                <Button variant="ghost" className="gap-2 px-0 hover:text-primary transition-colors" data-testid={`button-learn-more-${index}`}>
                  Learn More <ChevronRight className="w-4 h-4" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-20 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4" variant="outline" data-testid="badge-why-choose">
                Why Choose Us
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-why-choose-title">
                Your Trusted Technology Partner
              </h2>
              <p className="text-lg text-muted-foreground mb-8" data-testid="text-why-choose-subtitle">
                We combine technical excellence with business acumen to deliver solutions that truly make a difference.
              </p>

              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4" data-testid={`feature-${index}`}>
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1" data-testid={`text-feature-title-${index}`}>
                        {feature.text}
                      </h3>
                      <p className="text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-metric-years">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </Card>
              <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-metric-team">20+</div>
                <div className="text-sm text-muted-foreground">Team Members</div>
              </Card>
              <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-metric-uptime">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime SLA</div>
              </Card>
              <Card className="p-8 text-center">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-metric-support">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4" variant="outline" data-testid="badge-process">
              Our Process
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-process-title">
              How We Work With You
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-process-subtitle">
              A proven, agile approach that ensures your project success from start to finish.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative" data-testid={`process-step-${index}`}>
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-white">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3" data-testid={`text-process-step-title-${index}`}>
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-process-step-description-${index}`}>
                    {step.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4" variant="outline" data-testid="badge-testimonials">
              Testimonials
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-testimonials-title">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-testimonials-subtitle">
              Don't just take our word for it - hear from businesses we've helped succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 backdrop-blur-sm bg-card/90 border-card-border" data-testid={`card-testimonial-${index}`}>
                <div className="flex gap-1 mb-4" data-testid={`rating-${index}`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" data-testid={`star-${index}-${i}`} />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`text-testimonial-quote-${index}`}>
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <Avatar data-testid={`avatar-${index}`}>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold" data-testid={`text-testimonial-name-${index}`}>
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-testimonial-role-${index}`}>
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4" variant="outline" data-testid="badge-portfolio">
              Our Work
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-portfolio-title">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-portfolio-subtitle">
              Explore some of our recent success stories and innovative solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {portfolio.map((project, index) => (
              <Card key={index} className="overflow-hidden hover-elevate transition-all duration-300 group backdrop-blur-sm bg-card/90" data-testid={`card-portfolio-${index}`}>
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center" data-testid={`portfolio-image-${index}`}>
                  <div className="text-6xl font-bold text-primary/20">{project.category.split(" ")[0]}</div>
                </div>
                <div className="p-8">
                  <Badge className="mb-3" variant="secondary" data-testid={`badge-portfolio-category-${index}`}>
                    {project.category}
                  </Badge>
                  <h3 className="text-2xl font-bold mb-3" data-testid={`text-portfolio-title-${index}`}>
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <Badge key={i} variant="outline" className="text-xs" data-testid={`badge-tech-${index}-${i}`}>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-primary font-medium" data-testid={`result-${index}`}>
                    <CheckCircle2 className="w-5 h-5" />
                    <span data-testid={`text-portfolio-result-${index}`}>{project.result}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" data-testid="button-view-all-projects">
              View All Projects <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4" variant="outline" data-testid="badge-contact">
              Get In Touch
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-contact-title">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-contact-subtitle">
              Ready to start your project? Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <Card className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service Interest</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-service">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="web-development" data-testid="option-web-development">Web Development</SelectItem>
                              <SelectItem value="mobile-apps" data-testid="option-mobile-apps">Mobile Apps</SelectItem>
                              <SelectItem value="ecommerce" data-testid="option-ecommerce">E-commerce Solutions</SelectItem>
                              <SelectItem value="cloud" data-testid="option-cloud">Cloud Solutions</SelectItem>
                              <SelectItem value="ai-analytics" data-testid="option-ai-analytics">AI & Data Analytics</SelectItem>
                              <SelectItem value="plm" data-testid="option-plm">PLM Services</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about your project..."
                              className="min-h-32 resize-none"
                              {...field}
                              data-testid="textarea-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" size="lg" className="w-full gap-2" data-testid="button-submit-contact">
                      Send Message <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </Form>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email Us</h3>
                    <p className="text-sm text-muted-foreground" data-testid="text-email">contact@techvision.com</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Call Us</h3>
                    <p className="text-sm text-muted-foreground" data-testid="text-phone">+1 (555) 123-4567</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Visit Us</h3>
                    <p className="text-sm text-muted-foreground" data-testid="text-address">
                      123 Tech Street, Suite 100<br />
                      San Francisco, CA 94105
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10">
                <h3 className="font-semibold mb-2">Office Hours</h3>
                <p className="text-sm text-muted-foreground mb-1" data-testid="text-hours">
                  Monday - Friday: 9:00 AM - 6:00 PM
                </p>
                <p className="text-sm text-muted-foreground" data-testid="text-response-time">
                  Average response time: 2 hours
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">TechVision</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Empowering businesses with innovative IT solutions since 2019.
              </p>
              <div className="flex gap-3">
                <Button size="icon" variant="ghost" data-testid="button-social-facebook">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button size="icon" variant="ghost" data-testid="button-social-twitter">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button size="icon" variant="ghost" data-testid="button-social-linkedin">
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button size="icon" variant="ghost" data-testid="button-social-github">
                  <Github className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-web">Web Development</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-mobile">Mobile Apps</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-ecommerce">E-commerce</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-cloud">Cloud Solutions</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-ai">AI & Analytics</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-plm">PLM Services</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-about">About Us</a></li>
                <li><a href="#portfolio" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-work">Our Work</a></li>
                <li><a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-contact">Contact</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-careers">Careers</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Newsletter</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Stay updated with our latest insights and offerings.
              </p>
              <div className="flex gap-2">
                <Input type="email" placeholder="Your email" className="text-sm" data-testid="input-newsletter" />
                <Button data-testid="button-newsletter">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p data-testid="text-copyright">
              © 2024 TechVision Solutions. All rights reserved. | <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a> | <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            </p>
          </div>
        </div>
      </footer>

      {/* AI Chat Widget */}
      <ChatWidget isOpen={isChatOpen} onClose={setIsChatOpen} />
    </div>
  );
}

// AI Chat Widget Component
function ChatWidget({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const setIsChatOpen = onClose as any;
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    {
      role: "assistant",
      content: "Hello! I'm here to help you learn about our IT services. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
  const { toast } = useToast();

  if (!isOpen) {
    return (
      <Button
        size="lg"
        className="fixed bottom-6 right-6 rounded-full w-16 h-16 shadow-2xl z-50 animate-pulse"
        onClick={() => setIsChatOpen(true)}
        data-testid="button-chat-open"
      >
        <MessageSquare className="w-6 h-6" />
      </Button>
    );
  }

  // Helper to scroll to bottom
  const messagesEndRef = messages.length;

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          messages: [...messages, { role: "user", content: userMessage }],
        }),
      });

      const result = await response.json();

      if (result.success && result.message) {
        setMessages(prev => [
          ...prev,
          { role: "assistant", content: result.message },
        ]);
      } else {
        throw new Error(result.error || "Failed to get response");
      }
    } catch (error: any) {
      toast({
        title: "Chat error",
        description: "Failed to get a response. Please try again or use the contact form.",
        variant: "destructive",
      });
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: "I'm having trouble responding right now. Please use the contact form for assistance.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-3rem)] z-50" data-testid="widget-chat">
      <Card className="shadow-2xl backdrop-blur-md bg-card/95 border-border">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold" data-testid="text-chat-title">AI Assistant</h3>
              <p className="text-xs text-muted-foreground">Always here to help</p>
            </div>
          </div>
          <Button size="icon" variant="ghost" onClick={onClose} data-testid="button-chat-close">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="h-96 overflow-y-auto p-4 space-y-4" data-testid="chat-messages">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              data-testid={`message-${index}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
              >
                <p className="text-sm" data-testid={`text-message-content-${index}`}>{message.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start" data-testid="chat-loading">
              <div className="bg-muted rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.1s" }} />
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.2s" }} />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSend()}
              placeholder="Ask about our services..."
              disabled={isLoading}
              data-testid="input-chat-message"
            />
            <Button onClick={handleSend} disabled={isLoading || !input.trim()} data-testid="button-send-message">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
