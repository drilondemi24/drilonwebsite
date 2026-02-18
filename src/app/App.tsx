import { useState } from "react";
import { motion } from "motion/react";
import { Figma, Sparkles, ArrowRight, Mail, Layout, Database, LineChart, Users } from "lucide-react";
import { SiAdobephotoshop, SiAdobeillustrator, SiAdobexd } from "react-icons/si";
import { AuroraBackground } from "@/app/components/AuroraBackground";
import { ContactForm } from "@/app/components/ContactForm";
import { GridBackground } from "@/app/components/GridBackground";
import { Navigation } from "@/app/components/Navigation";
import { SectionHeader } from "@/app/components/SectionHeader";
import { ProjectCard } from "@/app/components/ProjectCard";
import { LogoCard } from "@/app/components/LogoCard";
import { LogoModal } from "@/app/components/LogoModal";
import { SocialMediaMarquee } from "@/app/components/SocialMediaMarquee";
import { SkillCard } from "@/app/components/SkillCard";
import { TestimonialCard } from "@/app/components/TestimonialCard";
import { Footer } from "@/app/components/Footer";
import { Button } from "@/app/components/Button";
import profileImage from "/public/assets/254a74915305926c24693cc3c25f9af6a5dc7745.png";
import workbloxImage from "/public/assets/96628f103f960d3d689279cf667cdb8dea4c8e5b.png";
import fivaImage from "/public/assets/da1fd49befc5402fee52cd525ce6da924948e400.png";
import workblox404Image from "/public/assets/773c6d14f7c857972d4bd650e3c654f1411995a6.png";
import workbloxLogoImage from "/public/assets/c044b56280742261b063d13d31464de7339ac42d.png";
import wudgetsLogoImage from "/public/assets/86475b8d75b4c2f1e3368f2af3b6c8e544543410.png";
import eliteHomeTherapyImage from "/public/assets/b6cc983ddaded72146a675e8178059bfd88be353.png";
import sweetLondonImage from "/public/assets/379517f3422b2cf9abfcdc28515134b663d3609a.png";
import socialPost1 from "/public/assets/ff133c250ceb094d4bb39c98a06de6a50db10cea.png";
import socialPost2 from "/public/assets/a0963cd6bd9e3fc63b5804b84c3d378345d57bee.png";
import socialPost3 from "/public/assets/c3e9b9efaa533e19c7a85b2fe02c96dcef6ea66c.png";
import socialPost4 from "/public/assets/674b19865c844e0a1f78cf015a54267f31a16ec4.png";
import socialPost5 from "/public/assets/69d26f52c411e08acf40885a739a89f39b9bb171.png";
import socialPost6 from "/public/assets/721b7dc453c371755c50877c793d559cd8c705fa.png";
import socialPost7 from "/public/assets/64a18d0f920958b9344f4374370e02de9e3e0ea7.png";
import socialPost8 from "/public/assets/ff51e6d2bbe3b80c14ea05136d735e1ede79ba69.png";
import socialPost9 from "/public/assets/ab1416536d2ade22c96668ce8ccea5f333aedd81.png";
import smartHomeImage from "/public/assets/2bcb92b9876039725831a1b669514f82882717a1.png";
import homeBuilderImage from "/public/assets/3494efd25167fed7365e8143b457e4db25c42a51.png";
import realEstateImage from "/public/assets/ae0d0169cab9c225b78e0cd78009a523ddfbb6c4.png";
import reltoImage from "/public/assets/8069cee2f1b231e13558df5231863559cec0c803.png";

export default function App() {
  const projects = [
    {
      title: "WorkBlox",
      description:
        "Workblox brings tasks, recurring processes, calendar, docs, and conversations into one AI workspace.",
      image: workbloxImage,
      tags: [
        "Smart Calendar",
        "Workspace from a prompt",
        "Automations in plain english",
        "AI advisor",
        "Unified dashboard",
        "Connected Workspaces",
        "On-Screen AI Assistant",
      ],
      gradient: "from-blue-600/50 to-white/50",
      url: "https://www.workblox.ai/",
    },
    {
      title: "Smart Home Energy",
      description:
        "IoT smart home app for energy monitoring and device control with real-time analytics.",
      image: smartHomeImage,
      tags: ["IoT", "Mobile App", "Energy Tracking", "Smart Home", "Analytics"],
      gradient: "from-purple-600/50 to-blue-600/50",
      url: "https://www.behance.net/gallery/227871483/Smart-Home-app",
    },
    {
      title: "FIVA Investment",
      description:
        "Premium corporate website for investment firm",
      image: fivaImage,
      tags: ["Corporate", "Web Design", "Premium"],
      gradient: "from-white/50 to-pink-600/50",
      url: "https://fivainvestment.com/",
    },
    {
      title: "WorkBlox 404 Page",
      description:
        "Playful and engaging 404 error page design with friendly character illustration.",
      image: workblox404Image,
      tags: ["UI Design", "Illustration", "UX"],
      gradient: "from-cyan-400/50 to-blue-500/50",
      url: "https://www.behance.net/gallery/243029477/404-Page-Design-with-Friendly-Mascot",
    },
    {
      title: "Relto",
      description:
        "NYC data & analytics platform for real-time insights",
      image: reltoImage,
      tags: ["Analytics", "Data Viz", "B2B"],
      gradient: "from-cyan-600/50 to-blue-600/50",
    },
    {
      title: "Real Estate Agency",
      description:
        "Elegant landing page for luxury real estate showcasing premium properties with sophistication and comfort",
      image: realEstateImage,
      tags: ["Real Estate", "Landing Page", "Luxury", "Web Design"],
      gradient: "from-stone-600/50 to-amber-600/50",
      url: "https://www.behance.net/gallery/218414201/Real-Estate-Agency-Landing-Page-Website-Design",
    },
    {
      title: "Home Builder Website",
      description:
        "Premium website for luxury home construction company - Building Better Homes, Together",
      image: homeBuilderImage,
      tags: ["Corporate", "Interior Design", "Luxury", "Web Design"],
      gradient: "from-amber-600/50 to-stone-600/50",
      url: "https://www.behance.net/gallery/227872225/Web-Design",
    },
  ];

  const tools = [
    { name: "Figma", icon: <Figma /> },
    {
      name: "Adobe Photoshop",
      icon: <SiAdobephotoshop className="w-6 h-6" />,
    },
    {
      name: "Adobe Illustrator",
      icon: <SiAdobeillustrator className="w-6 h-6" />,
    },
    {
      name: "Adobe XD",
      icon: <SiAdobexd className="w-6 h-6" />,
    },
  ];

  const skills = [
    { name: "UI/UX Design", icon: <Layout /> },
    { name: "Data Visualization", icon: <Database /> },
    { name: "Analytics", icon: <LineChart /> },
    { name: "User Research", icon: <Users /> },
  ];

  const testimonials = [
    {
      quote:
        "Drilon has been a game-changer for our SaaS product. His deep understanding of user needs and ability to translate them into intuitive designs has significantly improved our user experience and engagement.",
      author: "Sarah Johnson",
      role: "VP of Product",
      company: "TechFlow Inc",
    },
    {
      quote:
        "Working with Drilon was exceptional. His expertise in data visualization helped us create a platform that our clients love. The attention to detail and product thinking is unmatched.",
      author: "Michael Chen",
      role: "CTO",
      company: "DataSync",
    },
  ];

  const logoProjects = [
    {
      brandName: "Workblox – Brand Identity Design",
      descriptor:
        "AI-powered analytics platform for enterprises",
      logoSrc: workbloxLogoImage,
      images: [
        workbloxLogoImage,
        "https://images.unsplash.com/photo-1758770478125-4850521fd941?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBpcGhvbmV8ZW58MXx8fHwxNzY5NjEyMDk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        workbloxImage,
        workblox404Image,
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGd1aWRlbGluZXMlMjBkZXNpZ258ZW58MXx8fHwxNzY5NTQ4MjgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      tags: ["Branding", "Logo Design"],
      accentColor: "from-blue-500/20 to-cyan-500/20",
      url: "https://www.behance.net/gallery/235545293/Workblox-Brand-Identity-Design",
    },
    {
      brandName: "Personal company logo identity",
      descriptor: "Personal company logo identity",
      logoSrc: wudgetsLogoImage,
      images: [
        wudgetsLogoImage,
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwZGVzaWduJTIwY29uY2VwdHxlbnwxfHx8fDE3Njk1NDgyODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMG1vY2t1cHxlbnwxfHx8fDE3Njk1NDgyODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      tags: ["Branding", "Logo Design"],
      accentColor: "from-white/20 to-pink-500/20",
      url: "https://www.behance.net/gallery/227923673/Personal-company-logo-identity",
    },
    {
      brandName: "Elite Home Therapy",
      descriptor: "Healthcare & wellness brand identity",
      logoSrc: eliteHomeTherapyImage,
      images: [
        eliteHomeTherapyImage,
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwYnJhbmRpbmd8ZW58MXx8fHwxNzY5NTQ4MjgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMGJyYW5kaW5nfGVufDF8fHx8MTc2OTU0ODI4MHww&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      tags: ["Branding", "Logo Design"],
      accentColor: "from-white/20 to-green-500/20",
      url: "#",
    },
    {
      brandName: "Sweet London",
      descriptor: "Sweet Shop Brand Identity",
      logoSrc: sweetLondonImage,
      images: [
        sweetLondonImage,
        "https://images.unsplash.com/photo-1584634731339-252c581abfc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2VldCUyMHNob3AlMjBicmFuZGluZ3xlbnwxfHx8fDE3Njk1NDgyODB8MA&ixlib=rb-4.1.0&q=80&w=1080",
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5keSUyMHNob3AlMjBkZXNpZ258ZW58MXx8fHwxNzY5NTQ4MjgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      ],
      tags: ["Branding", "Logo Design"],
      accentColor: "from-pink-500/20 to-red-500/20",
      url: "#",
    },
  ];

  const socialMediaPosts = [
    {
      id: "1",
      platform: "Instagram",
      contentType: "Facebook",
      imageSrc: socialPost1,
      accentColor: "from-purple-500/30 to-pink-500/30",
    },
    {
      id: "2",
      platform: "Instagram",
      contentType: "Facebook",
      imageSrc: socialPost2,
      accentColor: "from-pink-500/30 to-red-500/30",
    },
    {
      id: "3",
      platform: "Instagram",
      contentType: "Facebook",
      imageSrc: socialPost3,
      accentColor: "from-blue-500/30 to-cyan-500/30",
    },
    {
      id: "4",
      platform: "Instagram",
      contentType: "Facebook",
      imageSrc: socialPost4,
      accentColor: "from-cyan-500/30 to-blue-500/30",
    },
    {
      id: "5",
      platform: "Instagram",
      contentType: "Facebook",
      imageSrc: socialPost5,
      accentColor: "from-orange-500/30 to-pink-500/30",
    },
    {
      id: "6",
      platform: "Instagram",
      contentType: "Facebook",
      imageSrc: socialPost6,
      accentColor: "from-blue-400/30 to-cyan-400/30",
    },
    {
      id: "7",
      platform: "Instagram",
      contentType: "Facebook",
      imageSrc: socialPost7,
      accentColor: "from-pink-500/30 to-red-500/30",
    },
    {
      id: "8",
      platform: "Instagram",
      contentType: "Facebook",
      imageSrc: socialPost8,
      accentColor: "from-pink-500/30 to-red-500/30",
    },
    {
      id: "9",
      platform: "Instagram",
      contentType: "Facebook",
      imageSrc: socialPost9,
      accentColor: "from-pink-500/30 to-red-500/30",
    },
  ];

  const logoWallItems = [
    {
      src: "https://images.unsplash.com/photo-1596551615043-e253cbe865eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtaW5pbWFsJTIwbG9nbyUyMGRlc2lnbiUyMGJsYWNrfGVufDF8fHx8MTc2OTU0MTkwNXww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Brand 1",
      accentColor: "from-blue-500/20 to-white/20",
    },
    {
      src: "https://images.unsplash.com/photo-1613905383527-8994ba2f9896?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWFzJTIwY29tcGFueSUyMGxvZ28lMjBtaW5pbWFsfGVufDF8fHx8MTc2OTU0MTkwMXww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Brand 2",
      accentColor: "from-white/20 to-pink-500/20",
    },
    {
      src: "https://images.unsplash.com/photo-1760138270903-d95903188730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBicmFuZCUyMGlkZW50aXR5JTIwbG9nb3xlbnwxfHx8fDE3Njk1NDE5MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Brand 3",
      accentColor: "from-green-500/20 to-emerald-500/20",
    },
    {
      src: "https://images.unsplash.com/photo-1759496434659-156333b25142?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwYnJhbmQlMjBsb2dvJTIwbW9kZXJufGVufDF8fHx8MTc2OTU0MTkwMnww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Brand 4",
      accentColor: "from-cyan-500/20 to-blue-500/20",
    },
    {
      src: "https://images.unsplash.com/photo-1596551615043-e253cbe865eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtaW5pbWFsJTIwbG9nbyUyMGRlc2lnbiUyMGJsYWNrfGVufDF8fHx8MTc2OTU0MTkwNXww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Brand 5",
      accentColor: "from-orange-500/20 to-red-500/20",
    },
    {
      src: "https://images.unsplash.com/photo-1613905383527-8994ba2f9896?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWFzJTIwY29tcGFueSUyMGxvZ28lMjBtaW5pbWFsfGVufDF8fHx8MTc2OTU0MTkwMXww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Brand 6",
      accentColor: "from-indigo-500/20 to-white/20",
    },
    {
      src: "https://images.unsplash.com/photo-1760138270903-d95903188730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBicmFuZCUyMGlkZW50aXR5JTIwbG9nb3xlbnwxfHx8fDE3Njk1NDE5MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Brand 7",
      accentColor: "from-teal-500/20 to-cyan-500/20",
    },
    {
      src: "https://images.unsplash.com/photo-1759496434659-156333b25142?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwYnJhbmQlMjBsb2dvJTIwbW9kZXJufGVufDF8fHx8MTc2OTU0MTkwMnww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Brand 8",
      accentColor: "from-pink-500/20 to-rose-500/20",
    },
  ];

  const [selectedLogo, setSelectedLogo] = useState(null);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <GridBackground />
      <Navigation />

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center px-6 pt-20"
      >
        {/* Aurora Background */}
        <AuroraBackground />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-12 backdrop-blur-xl">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-gray-300">
              Available for freelance projects
            </span>
          </div>

          {/* Headline with Glow */}
          <div className="relative mb-12">
            {/* Glow Effect Behind Headline */}
            <div className="absolute inset-0 blur-[80px] opacity-40">
              <div className="w-full h-full bg-gradient-to-r from-blue-500/60 via-white/60 to-cyan-500/60" />
            </div>

            <h1 className="relative text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.15]">
              I design products that make{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                complex systems
              </span>{" "}
              feel simple.
            </h1>
          </div>

          {/* Subheadline */}
          <p className="md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-16 text-[14px]">
            Senior UI/UX Designer focused on SaaS, AI, and
            integration-heavy platforms.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              variant="futuristic"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View My Work
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="glass"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <Mail className="w-5 h-5" />
              Get in Touch
            </Button>
          </div>

          {/* Trust Line */}
          <div className="text-sm text-gray-500">
            Trusted by startups and enterprises across the US
          </div>

        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            subtitle="Featured Work"
            title="Selected Projects"
            description="Exploring complex problems and crafting elegant solutions for leading SaaS companies."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                {...project}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>

        {/* Background Accent */}
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
      </section>

      {/* Brand Identity / Logo Design Section */}
      <section id="logos" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            subtitle="Brand Identity"
            title="Selected Logos"
            description="Crafting distinctive visual identities that align brand strategy with clarity, scalability, and recognition."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {logoProjects.map((logo, index) => (
              <LogoCard
                key={index}
                {...logo}
                delay={index * 0.1}
                onClick={() => setSelectedLogo(logo)}
              />
            ))}
          </div>

          {/* Social Media Posts Section */}
          <div id="social-media" className="mt-24">
            <SectionHeader
              subtitle="Social Media"
              title="Social Media Posts"
              description="A selection of visual content and motion designs created for social platforms."
            />
            <SocialMediaMarquee posts={socialMediaPosts} />
          </div>
        </div>

        {/* Background Accent */}
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl -z-10" />
      </section>

      {/* About Section */}
      <section
        id="about"
        className="relative py-16 px-6 bg-card/30 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group cursor-pointer"
            >
              <div className="aspect-square rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-primary/10 to-white/10 group-hover:border-cyan-500/50 transition-all duration-500">
                <motion.img
                  src={profileImage}
                  alt="Drilon Demi"
                  className="w-full h-full object-cover object-[center_20%] opacity-80"
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                />
              </div>
              {/* Decorative Border with enhanced glow */}
              <div className="absolute -inset-[2px] bg-gradient-to-r from-primary via-white to-cyan-600 rounded-2xl -z-10 blur-xl opacity-50 group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500" />

              {/* Animated corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400 rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyan-400 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyan-400 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400 rounded-br-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-225" />

              {/* Scanning line effect */}
              <motion.div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100"
                initial={false}
              >
                <motion.div
                  className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                  animate={{
                    top: ["0%", "100%"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionHeader
                subtitle="About Me"
                title="Product-focused designer"
                description=""
              />

              <div className="space-y-4 text-muted-foreground mb-8">
                <p>
                  I'm{" "}
                  <span className="text-foreground font-medium">
                    Drilon Demi
                  </span>
                  , a Senior UI/UX Designer with over 5 years of
                  experience designing and launching SaaS and
                  AI-driven products for US-based companies.
                </p>
                <p>
                  I focus on building end-to-end product
                  experiences that turn complex workflows, data,
                  and integrations into clear and usable
                  systems. My work sits at the intersection of
                  user needs, business goals, and technical
                  constraints.
                </p>
                <p>
                  I believe great product design isn't about
                  decoration—it's about enabling people to get
                  things done with confidence and minimal
                  friction.
                </p>
              </div>

              {/* Tools */}
              <div>
                <h3 className="text-sm uppercase tracking-wider text-cyan-400 mb-4 font-medium">
                  Tools & Software
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {tools.map((tool, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="relative flex items-center gap-3 p-4 bg-gradient-to-b from-black/60 to-black/30 backdrop-blur-xl border border-cyan-500/30 rounded-lg shadow-lg shadow-cyan-500/10 hover:shadow-xl hover:shadow-cyan-500/30 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden group"
                    >
                      {/* Bottom glow effect */}
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-8 bg-cyan-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                      <div className="text-cyan-400 relative z-10">
                        {tool.icon}
                      </div>
                      <span className="font-medium relative z-10">
                        {tool.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="mt-8">
                <h3 className="text-sm uppercase tracking-wider text-cyan-400 mb-4 font-medium">
                  Core Skills
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {skills.map((skill, index) => (
                    <SkillCard
                      key={index}
                      {...skill}
                      delay={index * 0.1}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section id="contact" className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <ContactForm />
        </div>

        {/* Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl -z-10" />
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="relative py-32 px-6 bg-card/30 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            subtitle="Client Feedback"
            title="What My Clients Say"
            description="Hear from satisfied clients about their experiences working with me."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                {...testimonial}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>

        {/* Background Accent */}
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
      </section>

      <Footer />
      {selectedLogo && (
        <LogoModal
          isOpen={true}
          onClose={() => setSelectedLogo(null)}
          brandName={selectedLogo.brandName}
          descriptor={selectedLogo.descriptor}
          images={selectedLogo.images}
          tags={selectedLogo.tags}
        />
      )}
    </div>
  );
}