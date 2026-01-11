import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Stethoscope,
  Send,
  Bot,
  User,
  AlertCircle,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: number;
  type: "bot" | "user";
  text: string;
}

const quickSymptoms = [
  "Headache",
  "Fever",
  "Cough",
  "Stomach pain",
  "Fatigue",
  "Dizziness",
];

const initialMessages: Message[] = [
  {
    id: 1,
    type: "bot",
    text: "Hello! I'm your AI health assistant. 👋 Tell me about your symptoms in simple words, and I'll help guide you to the right care.",
  },
  {
    id: 2,
    type: "bot",
    text: "What symptoms are you experiencing today? You can type or select from common symptoms below.",
  },
];

export default function SymptomChecker() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      text: text,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        `I understand you're experiencing ${text.toLowerCase()}. Let me ask a few questions to better understand your condition.`,
        "How long have you had these symptoms?",
        "Are you experiencing any other symptoms along with this?",
      ];
      const botMessage: Message = {
        id: messages.length + 2,
        type: "bot",
        text: responses[Math.floor(Math.random() * responses.length)],
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-primary-light/30 to-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Stethoscope className="w-4 h-4" />
              AI Symptom Checker
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Describe Your Symptoms
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our AI will help identify possible conditions and guide you to
              appropriate care. Designed for rural healthcare support.
            </p>
          </motion.div>

          {/* Chat Interface */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
              {/* Messages */}
              <div className="h-[400px] overflow-y-auto p-6 space-y-4">
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${
                        message.type === "user" ? "justify-end" : ""
                      }`}
                    >
                      {message.type === "bot" && (
                        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                          <Bot className="w-5 h-5 text-primary-foreground" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] p-4 rounded-2xl ${
                          message.type === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.text}</p>
                      </div>
                      {message.type === "user" && (
                        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                          <User className="w-5 h-5 text-secondary-foreground" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                      <Bot className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="bg-muted p-4 rounded-2xl">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce delay-100" />
                        <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce delay-200" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Quick Symptoms */}
              <div className="px-6 py-3 border-t border-border bg-muted/30">
                <p className="text-xs text-muted-foreground mb-2">
                  Quick select:
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickSymptoms.map((symptom) => (
                    <button
                      key={symptom}
                      onClick={() => handleSend(symptom)}
                      className="px-3 py-1.5 text-sm bg-background border border-border rounded-full hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-colors"
                    >
                      {symptom}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-border">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend(input);
                  }}
                  className="flex gap-3"
                >
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your symptoms here..."
                    className="flex-1 rounded-xl"
                  />
                  <Button type="submit" size="icon" className="rounded-xl">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-accent-light rounded-xl p-5 border border-accent/20"
              >
                <div className="flex gap-3">
                  <CheckCircle className="w-6 h-6 text-accent shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Simple Language</h3>
                    <p className="text-sm text-muted-foreground">
                      Designed for everyone — describe symptoms in your own
                      words, no medical terms needed.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-secondary-light rounded-xl p-5 border border-secondary/20"
              >
                <div className="flex gap-3">
                  <AlertCircle className="w-6 h-6 text-secondary shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Important Note</h3>
                    <p className="text-sm text-muted-foreground">
                      This is for guidance only. For emergencies, please contact
                      your local healthcare provider immediately.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
