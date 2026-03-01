import { Link } from "react-router-dom";
import {GraduationCap, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import logo from "../assets/logo.png";

const footerLinks = {
  Platform: [
    { label: "Find Tutors", href: "/find-tutor" },
    { label: "Become a Tutor", href: "/auth?mode=tutor" },
    { label: "Explore Subjects", href: "/explore" },
    { label: "Career Counselling", href: "/career" },
  ],
  Resources: [
    { label: "Study Store", href: "/store" },
    { label: "Blog Articles", href: "/explore#blog" },
    { label: "Success Stories", href: "#" },
    { label: "Help Center", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Refund Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

const socials = [
  { Icon: Facebook, href: "#" },
  { Icon: Twitter, href: "#" },
  { Icon: Instagram, href: "#" },
  { Icon: Youtube, href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <img
              src={logo}
              alt="TutorConnect Logo"
              className="h-20 w-auto object-contain transition-transform group-hover:scale-105"
            />
              <span className="font-display text-2xl font-bold text-white">
                TutorConnect
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "hsl(210 20% 70%)" }}>
              India's most trusted tutor discovery platform. Connecting students with the perfect tutors for every subject, every level, every goal.
            </p>
            <div className="flex flex-col gap-2 text-sm mb-6" style={{ color: "hsl(210 20% 65%)" }}>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent" />
                hello@tutorconnect.in
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent" />
                +91 97343 00950
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent" />
                Kolkata, India
              </div>
            </div>
            <div className="flex gap-3">
              {socials.map(({ Icon, href }, i) => (
                <a key={i} href={href} className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "hsl(221 83% 30%)" }}>
                  <Icon className="w-4 h-4 text-accent" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm transition-colors hover:text-accent"
                      style={{ color: "hsl(210 20% 65%)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderColor: "hsl(221 83% 25%)" }}>
          <p className="text-xs" style={{ color: "hsl(210 20% 50%)" }}>
            © 2026 TutorConnect. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs" style={{ color: "hsl(210 20% 50%)" }}>
            <span>Made with</span>
            <span className="text-accent">♥</span>
            <span>for learners everywhere</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
