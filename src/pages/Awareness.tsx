import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Heart,
  Shield,
  Droplets,
  Baby,
  Pill,
  Activity,
  Eye,
  Play,
  Volume2,
  ChevronRight,
  Search,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const diseaseCards = [
  {
    icon: Heart,
    title: "Heart Health",
    description: "Keep your heart strong",
    color: "bg-secondary",
    lightColor: "bg-secondary-light",
    symptoms: ["Chest pain", "Breathlessness", "Tiredness"],
    prevention: ["Exercise daily", "Eat healthy", "No smoking"],
  },
  {
    icon: Droplets,
    title: "Diabetes",
    description: "Control blood sugar",
    color: "bg-nutrition",
    lightColor: "bg-nutrition-light",
    symptoms: ["Thirst", "Frequent urination", "Weight loss"],
    prevention: ["Limit sugar", "Stay active", "Check regularly"],
  },
  {
    icon: Shield,
    title: "Malaria Prevention",
    description: "Stay safe from mosquitoes",
    color: "bg-accent",
    lightColor: "bg-accent-light",
    symptoms: ["High fever", "Chills", "Headache"],
    prevention: ["Use nets", "Drain water", "Wear full clothes"],
  },
  {
    icon: Baby,
    title: "Child Health",
    description: "Keep children healthy",
    color: "bg-wellness",
    lightColor: "bg-wellness-light",
    symptoms: ["Fever", "Not eating", "Crying more"],
    prevention: ["Vaccinate", "Clean water", "Wash hands"],
  },
  {
    icon: Activity,
    title: "High Blood Pressure",
    description: "Know your numbers",
    color: "bg-primary",
    lightColor: "bg-primary-light",
    symptoms: ["Headache", "Dizziness", "Nosebleeds"],
    prevention: ["Less salt", "Exercise", "Relax"],
  },
  {
    icon: Eye,
    title: "Eye Care",
    description: "Protect your vision",
    color: "bg-secondary",
    lightColor: "bg-secondary-light",
    symptoms: ["Blurry vision", "Eye pain", "Redness"],
    prevention: ["Rest eyes", "Good light", "Regular checkup"],
  },
];

const videoResources = [
  {
    title: "Hand Washing Guide",
    duration: "2 min",
    thumbnail: "🧼",
    category: "Hygiene",
  },
  {
    title: "First Aid Basics",
    duration: "5 min",
    thumbnail: "🩹",
    category: "Emergency",
  },
  {
    title: "Healthy Cooking Tips",
    duration: "4 min",
    thumbnail: "🥗",
    category: "Nutrition",
  },
];

export default function Awareness() {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <Layout>
      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-accent-light/30 to-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
              <BookOpen className="w-4 h-4" />
              Health Awareness Portal
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Learn About Health
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Simple health information with pictures and audio. Easy to
              understand for everyone.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-xl mx-auto mb-10"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search health topics..."
                className="pl-12 py-6 text-lg rounded-2xl"
              />
              <Button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl">
                <Volume2 className="w-4 h-4 mr-2" />
                Voice Search
              </Button>
            </div>
          </motion.div>

          {/* Disease Cards */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Pill className="w-5 h-5 text-accent" />
              Common Health Topics
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {diseaseCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  onClick={() =>
                    setSelectedCard(selectedCard === index ? null : index)
                  }
                  className={`${card.lightColor} rounded-2xl p-6 cursor-pointer transition-all hover:scale-[1.02] border-2 ${
                    selectedCard === index
                      ? "border-accent shadow-lg"
                      : "border-transparent"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-16 h-16 rounded-2xl ${card.color} flex items-center justify-center`}
                    >
                      <card.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{card.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {card.description}
                      </p>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="rounded-full shrink-0"
                    >
                      <Volume2 className="w-5 h-5 text-muted-foreground" />
                    </Button>
                  </div>

                  {selectedCard === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-4 pt-4 border-t border-border/50"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold text-sm mb-2 text-destructive flex items-center gap-1">
                            ⚠️ Warning Signs
                          </h4>
                          <ul className="space-y-1">
                            {card.symptoms.map((s) => (
                              <li
                                key={s}
                                className="text-sm flex items-center gap-2"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-destructive" />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm mb-2 text-accent flex items-center gap-1">
                            ✅ How to Prevent
                          </h4>
                          <ul className="space-y-1">
                            {card.prevention.map((p) => (
                              <li
                                key={p}
                                className="text-sm flex items-center gap-2"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                {p}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <Button className="w-full mt-4" size="sm">
                        Learn More
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Video Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Play className="w-5 h-5 text-accent" />
                Video Lessons
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {videoResources.map((video, index) => (
                  <motion.div
                    key={video.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border group cursor-pointer hover:shadow-xl transition-shadow"
                  >
                    <div className="aspect-video bg-muted flex items-center justify-center text-6xl relative">
                      {video.thumbnail}
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-6 h-6 text-accent-foreground fill-accent-foreground ml-1" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs px-2 py-1 bg-accent-light text-accent rounded-full">
                          {video.category}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {video.duration}
                        </span>
                      </div>
                      <h3 className="font-semibold">{video.title}</h3>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Emergency Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-12 bg-gradient-to-r from-destructive to-secondary rounded-2xl p-6 text-white"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl">
                    🚨
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Emergency?</h3>
                    <p className="opacity-90">
                      If you feel very sick, call for help right away!
                    </p>
                  </div>
                </div>
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-destructive hover:bg-white/90 rounded-xl"
                >
                  Emergency Helpline: 112
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
