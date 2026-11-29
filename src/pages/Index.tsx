import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Database,
  Cloud,
  RefreshCw,
  Zap,
  FileSpreadsheet,
  Server,
  Target,
  Users,
  Lightbulb,
  Award,
  Building2,
  ShoppingCart,
  Heart,
  Landmark,
  Calendar,
  Clock,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  TrainFront,
} from "lucide-react";
import { useContactForm, HONEYPOT_STYLE } from "@/hooks/useContactForm";
import { CONTACT_EMAIL, formatPostDate } from "@/config/site";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import FloatingActions from "@/components/FloatingActions";
import SEO from "@/components/SEO";
import heroImage from "@/assets/hero-data-transformation.jpg";
import teamImage from "@/assets/about-team.jpg";
import servicesImage from "@/assets/services-infrastructure.jpg";
import portfolioImage from "@/assets/portfolio-migration.jpg";
import blogImage from "@/assets/blog-insights.jpg";
import contactImage from "@/assets/contact-office.jpg";
import serviceDataMigration from "@/assets/service-data-migration.jpg";
import serviceDataConversion from "@/assets/service-data-conversion.jpg";
import serviceDatabaseOptimization from "@/assets/service-database-optimization.jpg";
import serviceAzureSQL from "@/assets/service-azure-sql.jpg";
import serviceExcelAccess from "@/assets/service-excel-access.jpg";
import serviceSQLServer from "@/assets/service-sql-server.jpg";
import serviceWebDevelopment from "@/assets/service-web-development.jpg";
import serviceDatabaseMaintenance from "@/assets/service-database-maintenance.jpg";
import { blogPosts } from "@/data/blogPosts";

const Index = () => {
  const statsSection = useScrollAnimation();
  const aboutSection = useScrollAnimation();
  const servicesSection = useScrollAnimation();
  const portfolioSection = useScrollAnimation();
  const blogSection = useScrollAnimation();
  const contactSection = useScrollAnimation();
  const { formData, handleChange, handleSubmit, sending } = useContactForm("Home page");

  const services = [
    {
      id: "data-migration",
      image: serviceDataMigration,
      title: "Data Migration Services",
      description: "Seamlessly migrate your data across platforms with our proven methodologies.",
      features: ["Minimal downtime migration", "Cross-platform transfer", "Data integrity verification"],
      alt: "Professional working on data migration with multiple screens",
    },
    {
      id: "data-conversion",
      image: serviceDataConversion,
      title: "Data Conversion",
      description: "Transform your data formats while maintaining structure and accuracy.",
      features: ["Format transformation", "Structure optimization", "Automated validation"],
      alt: "Team analyzing data conversion and transformation",
    },
    {
      id: "database-optimization",
      image: serviceDatabaseOptimization,
      title: "Database Optimization",
      description: "Enhance performance and efficiency of your database infrastructure.",
      features: ["Query optimization", "Index tuning", "Performance monitoring"],
      alt: "Professionals reviewing database performance metrics",
    },
    {
      id: "database-maintenance",
      image: serviceDatabaseMaintenance,
      title: "Database Maintenance",
      description: "Proactive maintenance and monitoring to keep your databases healthy and performant.",
      features: ["Health checks", "Backup verification", "Proactive monitoring"],
      alt: "Technician monitoring database health and performance metrics",
    },
    // Azure SQL Solutions - hidden
    // {
    //   id: "azure-sql",
    //   image: serviceAzureSQL,
    //   title: "Azure SQL Solutions",
    //   description: "Leverage the power of cloud computing for your data infrastructure.",
    //   features: ["Cloud migration", "Hybrid solutions", "Security implementation"],
    //   alt: "Team working with Azure cloud solutions and dashboards",
    // },
    {
      id: "excel-access",
      image: serviceExcelAccess,
      title: "Excel & MS Access Solutions",
      description: "Modernize and optimize your Excel and MS Access applications.",
      features: ["Application development", "Automation solutions", "Integration services"],
      alt: "Professional working with Excel spreadsheets",
    },
    // SQL Server & SSIS - hidden
    // {
    //   id: "sql-server-ssis",
    //   image: serviceSQLServer,
    //   title: "SQL Server & SSIS",
    //   description: "Expert implementation and management of SQL Server solutions.",
    //   features: ["ETL development", "Package optimization", "Server management"],
    //   alt: "Team managing SQL Server infrastructure and monitoring",
    // },
    {
      id: "web-development",
      image: serviceWebDevelopment,
      title: "Web Development",
      description: "Custom web applications built with modern technologies and best practices.",
      features: ["Responsive design", "Full-stack development", "Modern frameworks"],
      alt: "Professional web development workspace with modern design",
    },
  ];

  // How every engagement runs. Order matters, so these render as numbered steps.
  const values = [
    {
      icon: Target,
      title: "Assess",
      description: "Read-only review first. We baseline the numbers before touching anything.",
    },
    {
      icon: Zap,
      title: "Fix",
      description: "Changes in small, reversible batches, scheduled around your business hours.",
    },
    {
      icon: CheckCircle,
      title: "Verify",
      description: "Re-measure against the baseline. Row counts and checksums for every migration.",
    },
    {
      icon: Award,
      title: "Hand over",
      description: "Scripts, a runbook and a plain-English summary your team can keep.",
    },
  ];

  const projects = [
    {
      icon: Building2,
      title: "Enterprise Data Migration",
      client: "Manufacturing Company",
      description: "Migrated 10+ years of legacy data from multiple Access databases to SQL Server 2019, improving query performance.",
      technologies: ["MS Access", "SQL Server", "SSIS"],
    },
    {
      icon: TrainFront,
      title: "Transport Database Optimization",
      client: "Train Transport",
      description: "Optimized SQL Server database handling 1M+ daily transactions, significantly reducing response times.",
      technologies: ["SQL Server", "Index Optimization", "Query Tuning"],
    },
    {
      icon: Heart,
      title: "Healthcare Data Integration",
      client: "Regional Healthcare",
      description: "Integrated patient data from multiple facilities into a centralized system with complete compliance.",
      technologies: ["SQL Server", "SSIS", "Data Encryption"],
    },
    {
      icon: Landmark,
      title: "Database Maintenance",
      client: "Pension Administrator",
      description: "Maintain Legacy systems running Visual Basic and SQL Server as backend, including web app running on SQL Server backend",
      technologies: ["SQL Server", "Visual Basic", "C#"],
    },
  ];

  // Show only the latest 3 blog posts
  const posts = blogPosts.slice(0, 3);

  return (
    <div className="min-h-screen">
      <SEO
        title="SQL Server Consultant in Vancouver, BC | NexServ Consulting"
        description="SQL Server performance tuning, data migration, and Excel/MS Access modernization for small and mid-sized businesses. Based in Metro Vancouver, BC."
        keywords="data migration, database optimization, Azure SQL, SQL Server, SSIS, data conversion, cloud solutions, MS Access, Excel automation, web development"
        canonical="/"
      />
      <FloatingActions />
      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden pt-24 sm:pt-16 md:pt-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background via-[hsl(192,60%,12%)] to-[hsl(220,50%,15%)]" />
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Data transformation and cloud computing"
            className="w-full h-full object-cover opacity-10"
            fetchPriority="high"
          />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-5xl mx-auto text-center animate-fade-in">
            <p className="text-sm md:text-base font-medium uppercase tracking-widest text-primary mb-6">
              SQL Server · MS Access · Excel · Data Migration
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-white leading-tight text-balance">
              Slow SQL Server or a fragile Access database? We fix the data systems your business runs on.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
              Performance tuning, safe migrations and modernization for small and mid-sized businesses in Metro
              Vancouver and across Canada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/services">
                <Button size="lg" className="text-lg px-8 py-6">
                  Explore Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="#contact">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                  Get in Touch
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Hidden */}
      {/* <section
        ref={statsSection.elementRef}
        className={`py-20 px-4 bg-card/50 transition-all duration-1000 ${statsSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "15+", label: "Projects Completed" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "5+", label: "Enterprise Clients" },
              { value: "20+", label: "Years Experience" },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-fade-in">
                <div className="text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* About Section */}
      <section
        ref={aboutSection.elementRef}
        id="about"
        className={`py-32 px-4 transition-all duration-1000 ${aboutSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-foreground">About NexServ Consulting</h2>
            <p className="text-xl text-muted-foreground">
              We help small to medium businesses clean up, modernize, and stabilize their data systems. No drama, no
              confusion, no downtime surprises.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={teamImage}
                alt="NexServ Consulting team collaborating"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-foreground">Our Story</h3>
              <p className="text-muted-foreground text-lg">
                NexServ Consulting was founded by seasoned data engineers and database administrators with decades of hands-on experience fixing SQL
                Server performance issues, migrating legacy systems to Azure, and building reliable data pipelines that
                teams can trust.
              </p>
              <p className="text-muted-foreground text-lg">
                We’ve been in the trenches with messy databases, slow queries, broken ETL pipelines, and painful Excel or MS Access
                workflows. We know exactly how to turn unstable systems into stable ones.
              </p>
              <p className="text-muted-foreground text-lg">
                Today, we work with clients across industries, helping them migrate, optimize, and manage their data
                infrastructure with confidence.
              </p>
            </div>
          </div>

          {/* How we work */}
          <h3 className="text-3xl font-bold text-foreground text-center mb-8">How every engagement runs</h3>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <li key={index}>
                <Card className="h-full bg-card/50 border-border hover:bg-card transition-all">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-medium text-primary mb-1">Step {index + 1}</p>
                    <h4 className="text-xl font-semibold mb-2 text-foreground">{value.title}</h4>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services Section */}
      <section
        ref={servicesSection.elementRef}
        id="services"
        className={`py-32 px-4 bg-card/30 transition-all duration-1000 ${servicesSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-foreground">Our Services</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive data and web solutions tailored to meet your specific business needs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group bg-card border-border hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden w-full max-w-sm"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    <Link to={`/services/${service.id}`}>
                      Learn more<span className="sr-only"> about {service.title}</span>
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section
        ref={portfolioSection.elementRef}
        id="portfolio"
        className={`py-32 px-4 transition-all duration-1000 ${portfolioSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-foreground">Our Work</h2>
            <p className="text-xl text-muted-foreground">
              Discover how we've helped businesses transform their data infrastructure.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:shadow-xl hover:shadow-primary/10 transition-all"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                    <project.icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-2xl mb-2 text-foreground">{project.title}</CardTitle>
                  <p className="text-sm text-primary">{project.client}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section
        ref={blogSection.elementRef}
        id="blog"
        className={`py-32 px-4 bg-card/30 transition-all duration-1000 ${blogSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-foreground">Blog</h2>
            <p className="text-xl text-muted-foreground">Tips and best practices from our data experts.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={`${post.title} - ${post.category} insights and best practices for data management`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit mb-2">
                    {post.category}
                  </Badge>
                  <CardTitle className="text-xl text-foreground">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatPostDate(post.date)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View All Insights Button */}
          <div className="text-center mt-12">
            <Link to="/blog" onClick={() => window.scrollTo(0, 0)}>
              <Button size="lg" variant="outline">
                View All Insights
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        ref={contactSection.elementRef}
        id="contact"
        className={`py-32 px-4 transition-all duration-1000 ${contactSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-foreground">Get in Touch</h2>
            <p className="text-xl text-muted-foreground">
              Ready to transform your data infrastructure? Let's start a conversation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-muted-foreground hover:text-primary">
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-sm text-muted-foreground">Metro Vancouver, BC, Canada</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Send Us a Message</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Tell us what's slow or breaking. We reply within one business day.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-foreground">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          autoComplete="name"
                          className="bg-background border-border"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-foreground">
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          autoComplete="email"
                          className="bg-background border-border"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="company" className="text-sm font-medium text-foreground">
                          Company
                        </label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          autoComplete="organization"
                          className="bg-background border-border"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-medium text-foreground">
                          Phone Number
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          autoComplete="tel"
                          className="bg-background border-border"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-foreground">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Month-end reports take 40 minutes on SQL Server 2016"
                        rows={6}
                        className="bg-background border-border"
                      />
                    </div>

                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      style={HONEYPOT_STYLE}
                    />

                    <Button type="submit" size="lg" className="w-full" disabled={sending}>
                      {sending ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
