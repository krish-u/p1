import { Heart, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                Health<span className="text-primary">Wise</span> AI
              </span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              AI-powered healthcare accessible to everyone. Supporting UN SDG 3:
              Good Health & Well-Being for all communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <Link to="/symptoms" className="hover:text-primary transition-colors">
                  Symptom Checker
                </Link>
              </li>
              <li>
                <Link to="/mental-health" className="hover:text-primary transition-colors">
                  Mental Wellness
                </Link>
              </li>
              <li>
                <Link to="/nutrition" className="hover:text-primary transition-colors">
                  Nutrition Planner
                </Link>
              </li>
              <li>
                <Link to="/telemedicine" className="hover:text-primary transition-colors">
                  Telemedicine
                </Link>
              </li>
              <li>
                <Link to="/awareness" className="hover:text-primary transition-colors">
                  Health Awareness
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Accessibility
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                support@healthwise.ai
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                1-800-HEALTH
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span>Serving Rural & Urban Communities Worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/20 text-center text-sm text-background/50">
          <p>© 2024 HealthWise AI. Supporting UN SDG 3: Good Health & Well-Being</p>
        </div>
      </div>
    </footer>
  );
}
