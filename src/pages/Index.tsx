import { motion } from "framer-motion";
import {
  Stethoscope,
  Brain,
  Apple,
  Video,
  BookOpen,
  Heart,
  Shield,
  Users,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { FeatureCard } from "@/components/ui/FeatureCard";

const features = [
  {
    icon: Stethoscope,
    title: "AI Symptom Checker",
    description:
      "Describe your symptoms in simple words. Our AI guides you to the right care for rural healthcare support.",
    href: "/symptoms",
    variant: "primary" as const,
  },
  {
    icon: Brain,
    title: "Mental Health Support",
    description:
      "AI chatbot that understands your stress levels and provides personalized wellness resources.",
    href: "/mental-health",
    variant: "wellness" as const,
  },
  {
    icon: Apple,
    title: "Nutrition Planner",
    description:
      "Get AI-powered meal recommendations tailored to your health goals and dietary needs.",
    href: "/nutrition",
    variant: "nutrition" as const,
  },
  {
    icon: Video,
    title: "Telemedicine Portal",
    description:
      "Connect with certified doctors instantly through secure video consultations.",
    href: "/telemedicine",
    variant: "secondary" as const,
  },
  {
    icon: BookOpen,
    title: "Disease Awareness",
    description:
      "Simple, visual health education designed for everyone, including low-literacy communities.",
    href: "/awareness",
    variant: "accent" as const,
  },
];

const stats = [
  { value: "50K+", label: "Patients Helped" },
  { value: "500+", label: "Partner Doctors" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "24/7", label: "AI Availability" },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-light via-background to-wellness-light opacity-50" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-wellness/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Supporting UN SDG 3: Good Health & Well-Being
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight"
            >
              AI-Powered Healthcare
              <span className="text-gradient-primary block">For Everyone</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              Breaking healthcare barriers with intelligent AI solutions.
              Symptom checking, mental wellness, nutrition planning, and
              telemedicine — accessible anywhere, anytime.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button size="lg" className="text-base px-8 py-6 rounded-xl">
                <Heart className="w-5 h-5 mr-2" />
                Start Health Check
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base px-8 py-6 rounded-xl"
              >
                Watch Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Complete Health Solutions
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Five AI-powered modules designed to make quality healthcare
              accessible to every community
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                {...feature}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <Shield className="w-16 h-16 mx-auto mb-6 opacity-90" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Mission: Health Equity for All
              </h2>
              <p className="text-lg opacity-90 leading-relaxed">
                We believe quality healthcare is a fundamental right, not a
                privilege. Our AI-powered platform bridges the gap between rural
                communities and modern healthcare, making expert medical guidance
                accessible to everyone regardless of location or literacy level.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  icon: Users,
                  title: "Community First",
                  desc: "Designed for low-resource settings",
                },
                {
                  icon: Heart,
                  title: "Empathetic AI",
                  desc: "Understanding and supportive",
                },
                {
                  icon: Shield,
                  title: "Privacy Secured",
                  desc: "Your health data protected",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6"
                >
                  <item.icon className="w-10 h-10 mb-4 mx-auto" />
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm opacity-80">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-gradient-to-br from-muted to-primary-light/50 rounded-3xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Your Health Journey Today
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Join thousands who have taken control of their health with our
              AI-powered platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-base px-8 py-6 rounded-xl">
                Get Started Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base px-8 py-6 rounded-xl"
              >
                Contact Support
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
