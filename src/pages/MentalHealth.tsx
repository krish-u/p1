import { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Heart,
  Sun,
  Moon,
  Cloud,
  CloudRain,
  Sparkles,
  BookOpen,
  Phone,
  MessageCircle,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const moodOptions = [
  { icon: Sun, label: "Great", value: 5, color: "bg-accent" },
  { icon: Cloud, label: "Good", value: 4, color: "bg-primary" },
  { icon: Moon, label: "Okay", value: 3, color: "bg-nutrition" },
  { icon: CloudRain, label: "Low", value: 2, color: "bg-secondary" },
  { icon: Heart, label: "Need Help", value: 1, color: "bg-wellness" },
];

const resources = [
  {
    icon: BookOpen,
    title: "Guided Meditation",
    description: "5-minute stress relief exercises",
    action: "Start Now",
  },
  {
    icon: MessageCircle,
    title: "AI Chat Support",
    description: "Talk to our empathetic AI",
    action: "Chat Now",
  },
  {
    icon: Phone,
    title: "Crisis Helpline",
    description: "24/7 professional support",
    action: "Call Now",
  },
];

const weeklyMoods = [
  { day: "Mon", value: 4 },
  { day: "Tue", value: 3 },
  { day: "Wed", value: 4 },
  { day: "Thu", value: 5 },
  { day: "Fri", value: 4 },
  { day: "Sat", value: 5 },
  { day: "Sun", value: 4 },
];

export default function MentalHealth() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [stressLevel, setStressLevel] = useState(45);

  return (
    <Layout>
      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-wellness-light/30 to-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 bg-wellness/10 text-wellness px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Brain className="w-4 h-4" />
              Mental Wellness Hub
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              How Are You Feeling Today?
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Track your emotional wellness, detect stress patterns, and access
              resources tailored to your needs.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto grid lg:grid-cols-3 gap-8">
            {/* Main Panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Mood Selector */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-wellness" />
                  Today's Mood Check
                </h2>
                <div className="grid grid-cols-5 gap-3">
                  {moodOptions.map((mood) => (
                    <button
                      key={mood.value}
                      onClick={() => setSelectedMood(mood.value)}
                      className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${
                        selectedMood === mood.value
                          ? `${mood.color} border-transparent text-white scale-105`
                          : "border-border hover:border-wellness/50 hover:bg-wellness-light/50"
                      }`}
                    >
                      <mood.icon className="w-8 h-8 mb-2" />
                      <span className="text-sm font-medium">{mood.label}</span>
                    </button>
                  ))}
                </div>
                {selectedMood && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 p-4 bg-wellness-light rounded-xl"
                  >
                    <p className="text-sm text-foreground">
                      {selectedMood >= 4
                        ? "Wonderful! Keep nurturing your positive energy. Would you like to share what's making you feel good?"
                        : selectedMood >= 3
                        ? "It's okay to have neutral days. Would you like to try a quick mindfulness exercise?"
                        : "We're here for you. Let's explore some resources that might help you feel better."}
                    </p>
                    <Button className="mt-3" size="sm" variant="outline">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Talk to AI Assistant
                    </Button>
                  </motion.div>
                )}
              </motion.div>

              {/* Stress Detection */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-wellness" />
                  AI Stress Detection
                </h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">
                        Current Stress Level
                      </span>
                      <span className="font-semibold text-wellness">
                        {stressLevel}% - Moderate
                      </span>
                    </div>
                    <Progress value={stressLevel} className="h-3" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Based on your recent interactions and mood patterns, our AI
                    detects moderate stress levels. Consider taking short breaks
                    and practicing deep breathing.
                  </p>
                  <div className="flex gap-3">
                    <Button size="sm" variant="outline">
                      View Analysis
                    </Button>
                    <Button size="sm">Get Recommendations</Button>
                  </div>
                </div>
              </motion.div>

              {/* Weekly Mood Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-wellness" />
                  Weekly Mood Trend
                </h2>
                <div className="flex items-end justify-between h-32 gap-2">
                  {weeklyMoods.map((day, index) => (
                    <div key={day.day} className="flex-1 flex flex-col items-center">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${day.value * 20}%` }}
                        transition={{ delay: 0.4 + index * 0.05 }}
                        className="w-full bg-gradient-to-t from-wellness to-wellness/60 rounded-t-lg"
                      />
                      <span className="text-xs text-muted-foreground mt-2">
                        {day.day}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Resources */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <h2 className="font-bold text-lg mb-4">Quick Resources</h2>
                <div className="space-y-3">
                  {resources.map((resource, index) => (
                    <motion.div
                      key={resource.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="p-4 rounded-xl bg-wellness-light/50 hover:bg-wellness-light transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-wellness/20 flex items-center justify-center">
                          <resource.icon className="w-5 h-5 text-wellness" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm">
                            {resource.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {resource.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Daily Affirmation */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-br from-wellness to-wellness/80 rounded-2xl p-6 text-wellness-foreground"
              >
                <Sparkles className="w-8 h-8 mb-3 opacity-80" />
                <h3 className="font-bold mb-2">Daily Affirmation</h3>
                <p className="text-sm opacity-90 italic">
                  "I am capable of handling whatever comes my way today. I choose
                  peace over worry and progress over perfection."
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
