import { useState } from "react";
import { motion } from "framer-motion";
import {
  Apple,
  Utensils,
  Flame,
  Droplets,
  Leaf,
  Clock,
  ChefHat,
  Plus,
  Check,
  Star,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const mealPlan = [
  {
    time: "Breakfast",
    meal: "Oatmeal with Berries",
    calories: 320,
    image: "🥣",
    tags: ["High Fiber", "Heart Healthy"],
  },
  {
    time: "Lunch",
    meal: "Grilled Chicken Salad",
    calories: 450,
    image: "🥗",
    tags: ["Protein Rich", "Low Carb"],
  },
  {
    time: "Snack",
    meal: "Mixed Nuts & Apple",
    calories: 180,
    image: "🍎",
    tags: ["Energy Boost", "Omega-3"],
  },
  {
    time: "Dinner",
    meal: "Baked Salmon & Veggies",
    calories: 520,
    image: "🐟",
    tags: ["Brain Health", "Anti-Inflammatory"],
  },
];

const nutritionGoals = [
  { label: "Calories", current: 1470, target: 2000, unit: "kcal", color: "bg-nutrition" },
  { label: "Protein", current: 65, target: 80, unit: "g", color: "bg-secondary" },
  { label: "Water", current: 6, target: 8, unit: "glasses", color: "bg-primary" },
  { label: "Fiber", current: 22, target: 30, unit: "g", color: "bg-accent" },
];

const healthGoals = [
  "Weight Loss",
  "Muscle Gain",
  "Heart Health",
  "Energy Boost",
  "Better Sleep",
  "Diabetes Control",
];

export default function Nutrition() {
  const [selectedGoals, setSelectedGoals] = useState<string[]>(["Weight Loss"]);

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goal)
        ? prev.filter((g) => g !== goal)
        : [...prev, goal]
    );
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-nutrition-light/30 to-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 bg-nutrition/10 text-nutrition px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Apple className="w-4 h-4" />
              AI Nutrition Planner
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Your Personalized Meal Plan
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              AI-powered meal recommendations tailored to your health goals,
              dietary needs, and local food availability.
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Today's Plan */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-lg flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-nutrition" />
                    Today's Meal Plan
                  </h2>
                  <Button variant="outline" size="sm">
                    <ChefHat className="w-4 h-4 mr-2" />
                    Regenerate Plan
                  </Button>
                </div>

                <div className="space-y-4">
                  {mealPlan.map((meal, index) => (
                    <motion.div
                      key={meal.time}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-nutrition-light/50 hover:bg-nutrition-light transition-colors"
                    >
                      <div className="text-4xl">{meal.image}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            {meal.time}
                          </span>
                        </div>
                        <h3 className="font-semibold">{meal.meal}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          {meal.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-0.5 bg-nutrition/10 text-nutrition rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-nutrition font-semibold">
                          <Flame className="w-4 h-4" />
                          {meal.calories}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          calories
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Button className="w-full mt-4">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Custom Meal
                </Button>
              </motion.div>

              {/* Health Goals */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-nutrition" />
                  Your Health Goals
                </h2>
                <div className="flex flex-wrap gap-2">
                  {healthGoals.map((goal) => (
                    <button
                      key={goal}
                      onClick={() => toggleGoal(goal)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedGoals.includes(goal)
                          ? "bg-nutrition text-nutrition-foreground"
                          : "bg-muted hover:bg-nutrition/20"
                      }`}
                    >
                      {selectedGoals.includes(goal) && (
                        <Check className="w-4 h-4 inline mr-1" />
                      )}
                      {goal}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Our AI adjusts your meal recommendations based on these goals.
                </p>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Daily Progress */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <h2 className="font-bold text-lg mb-4">Daily Progress</h2>
                <div className="space-y-5">
                  {nutritionGoals.map((goal, index) => (
                    <motion.div
                      key={goal.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{goal.label}</span>
                        <span className="font-medium">
                          {goal.current}/{goal.target} {goal.unit}
                        </span>
                      </div>
                      <Progress
                        value={(goal.current / goal.target) * 100}
                        className="h-2"
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Tips Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-br from-nutrition to-nutrition/80 rounded-2xl p-6 text-nutrition-foreground"
              >
                <Leaf className="w-8 h-8 mb-3 opacity-80" />
                <h3 className="font-bold mb-2">Nutrition Tip</h3>
                <p className="text-sm opacity-90">
                  Eating slowly helps your body recognize when it's full,
                  reducing overeating by up to 20%. Try putting your fork down
                  between bites!
                </p>
              </motion.div>

              {/* Water Tracker */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-card rounded-2xl p-6 shadow-lg border border-border"
              >
                <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-primary" />
                  Water Intake
                </h2>
                <div className="flex justify-center gap-2">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-8 h-12 rounded-lg border-2 transition-colors ${
                        i < 6
                          ? "bg-primary border-primary"
                          : "border-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-center text-sm text-muted-foreground mt-3">
                  6 of 8 glasses today
                </p>
                <Button variant="outline" className="w-full mt-3" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Log Water
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
