import { useState } from "react";
import { motion } from "framer-motion";
import {
  Video,
  Phone,
  MessageSquare,
  Star,
  Clock,
  Calendar,
  Shield,
  Languages,
  MapPin,
  Filter,
  Search,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "General Physician",
    rating: 4.9,
    reviews: 256,
    experience: "15 years",
    languages: ["English", "Hindi"],
    available: true,
    nextSlot: "In 10 mins",
    image: "👩‍⚕️",
    fee: "$25",
  },
  {
    id: 2,
    name: "Dr. Rajesh Kumar",
    specialty: "Cardiologist",
    rating: 4.8,
    reviews: 189,
    experience: "20 years",
    languages: ["English", "Hindi", "Tamil"],
    available: true,
    nextSlot: "In 30 mins",
    image: "👨‍⚕️",
    fee: "$40",
  },
  {
    id: 3,
    name: "Dr. Emily Chen",
    specialty: "Pediatrician",
    rating: 4.9,
    reviews: 312,
    experience: "12 years",
    languages: ["English", "Mandarin"],
    available: false,
    nextSlot: "Tomorrow 9 AM",
    image: "👩‍⚕️",
    fee: "$30",
  },
  {
    id: 4,
    name: "Dr. Michael Osei",
    specialty: "Dermatologist",
    rating: 4.7,
    reviews: 145,
    experience: "8 years",
    languages: ["English", "French"],
    available: true,
    nextSlot: "In 1 hour",
    image: "👨‍⚕️",
    fee: "$35",
  },
];

const specialties = [
  "All",
  "General",
  "Cardiology",
  "Pediatrics",
  "Dermatology",
  "Mental Health",
];

export default function Telemedicine() {
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <Layout>
      <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-secondary-light/30 to-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Video className="w-4 h-4" />
              Telemedicine Portal
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Connect with Doctors Instantly
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Secure video consultations with certified healthcare professionals.
              Quality care accessible from anywhere.
            </p>
          </motion.div>

          {/* Search & Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-4xl mx-auto mb-8"
          >
            <div className="bg-card rounded-2xl p-4 shadow-lg border border-border">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search doctors, specialties..."
                    className="pl-10 rounded-xl"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                  {specialties.map((specialty) => (
                    <button
                      key={specialty}
                      onClick={() => setSelectedSpecialty(specialty)}
                      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                        selectedSpecialty === specialty
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-muted hover:bg-secondary/20"
                      }`}
                    >
                      {specialty}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Doctors Grid */}
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {doctors.map((doctor, index) => (
                <motion.div
                  key={doctor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-xl transition-shadow"
                >
                  <div className="flex gap-4">
                    {/* Avatar */}
                    <div className="w-20 h-20 rounded-2xl bg-secondary-light flex items-center justify-center text-4xl shrink-0">
                      {doctor.image}
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-lg">{doctor.name}</h3>
                          <p className="text-muted-foreground text-sm">
                            {doctor.specialty}
                          </p>
                        </div>
                        <Badge
                          variant={doctor.available ? "default" : "secondary"}
                          className={
                            doctor.available
                              ? "bg-accent text-accent-foreground"
                              : ""
                          }
                        >
                          {doctor.available ? "Available" : "Busy"}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 mt-3 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-nutrition fill-nutrition" />
                          <span className="font-medium">{doctor.rating}</span>
                          <span className="text-muted-foreground">
                            ({doctor.reviews})
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {doctor.experience}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        <Languages className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {doctor.languages.join(", ")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground">Next available</p>
                      <p className="font-semibold text-sm">{doctor.nextSlot}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-lg text-secondary">
                        {doctor.fee}
                      </span>
                      <div className="flex gap-2">
                        <Button size="icon" variant="outline" className="rounded-xl">
                          <MessageSquare className="w-4 h-4" />
                        </Button>
                        <Button size="icon" variant="outline" className="rounded-xl">
                          <Phone className="w-4 h-4" />
                        </Button>
                        <Button size="sm" className="rounded-xl">
                          <Video className="w-4 h-4 mr-2" />
                          Consult
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid md:grid-cols-3 gap-6 mt-12"
            >
              {[
                {
                  icon: Shield,
                  title: "HIPAA Compliant",
                  desc: "Your health data is encrypted and secure",
                },
                {
                  icon: Languages,
                  title: "Multi-Language",
                  desc: "Consult in your preferred language",
                },
                {
                  icon: MapPin,
                  title: "Rural Access",
                  desc: "Quality healthcare for remote communities",
                },
              ].map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-card rounded-xl p-5 border border-border flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary-light flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
