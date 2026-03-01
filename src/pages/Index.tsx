import { Link } from "react-router-dom";
import { ArrowRight, Play, BookOpen, Users, Award, Zap, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatsBar from "@/components/StatsBar";
import TutorCard from "@/components/TutorCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroBanner from "@/assets/hero-banner.jpg";
import tutor1 from "@/assets/tutor-1.jpg";
import tutor2 from "@/assets/tutor-2.jpg";

const subjects = [
  { name: "Mathematics", icon: "📐", count: "4,200 tutors" },
  { name: "Physics", icon: "⚛️", count: "2,100 tutors" },
  { name: "Chemistry", icon: "🧪", count: "1,900 tutors" },
  { name: "Biology", icon: "🧬", count: "1,600 tutors" },
  { name: "English", icon: "📚", count: "3,800 tutors" },
  { name: "Computer Sci.", icon: "💻", count: "2,600 tutors" },
  { name: "Economics", icon: "📊", count: "1,400 tutors" },
  { name: "Hindi", icon: "📝", count: "2,000 tutors" },
];

const sampleTutors = [
  {
    id: "1", name: "Priya Sharma", avatar: tutor1,
    subjects: ["Mathematics", "Physics", "IIT-JEE"],
    location: "Koramangala, Bengaluru",
    rating: 4.9, reviews: 248, price: 800, priceUnit: "hour" as const,
    mode: ["Online 1:1", "Home Visit"],
    experience: 8, isPremium: false, isVerified: true,
    highlight: "🏆 Top Rated",
  },
  {
    id: "2", name: "Rahul Verma", avatar: tutor2,
    subjects: ["Chemistry", "Biology", "NEET"],
    location: "Indiranagar, Bengaluru",
    rating: 4.8, reviews: 192, price: 600, priceUnit: "hour" as const,
    mode: ["Online Batch", "Coaching Center"],
    experience: 6, isPremium: false, isVerified: true,
  },
  {
    id: "3", name: "Meera Nair", avatar: tutor1,
    subjects: ["English", "Communication", "IELTS"],
    location: "HSR Layout, Bengaluru",
    rating: 4.7, reviews: 156, price: 500, priceUnit: "hour" as const,
    mode: ["Online 1:1"],
    experience: 5, isPremium: false, isVerified: true,
  },
];

const howItWorks = [
  { step: "01", title: "Search & Filter", desc: "Find tutors by subject, location, mode, and budget with smart AI matching.", icon: "🔍" },
  { step: "02", title: "View Profiles", desc: "Browse detailed profiles, qualifications, reviews, and demo class options.", icon: "👤" },
  { step: "03", title: "Unlock Contact", desc: "Subscribe to premium to access phone numbers, WhatsApp, and in-app chat.", icon: "🔓" },
  { step: "04", title: "Start Learning", desc: "Book your session, get AI recommendations, and track progress.", icon: "🚀" },
];

const testimonials = [
  { name: "Ananya M.", grade: "Class 12, JEE Aspirant", text: "Found my perfect Math tutor in 10 minutes. My score jumped from 60% to 94%!", avatar: "🎓" },
  { name: "Vikram P.", grade: "Parent, Mumbai", text: "TutorConnect made finding a verified tutor so easy. Love the rating system!", avatar: "👨‍👦" },
  { name: "Sneha R.", grade: "MBA Student, Delhi", text: "The career counselling feature helped me choose the right MBA specialization.", avatar: "💼" },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-hero-gradient min-h-[88vh] flex items-center">
        {/* Background image overlay */}
        <div className="absolute inset-0 opacity-15">
          <img src={heroBanner} alt="" className="w-full h-full object-cover" />
        </div>

        {/* Decorative circles */}
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-10 animate-float"
          style={{ background: "hsl(var(--accent))" }} />
        <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full opacity-10 animate-float delay-300"
          style={{ background: "hsl(var(--primary-light))" }} />

        <div className="section-container relative z-10 py-20">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium animate-fade-in-up"
              style={{ background: "hsl(var(--accent) / 0.2)", border: "1px solid hsl(var(--accent) / 0.4)", color: "hsl(var(--accent-light))" }}>
              <Zap className="w-4 h-4" />
              AI-Powered Tutor Matching — India's #1 Platform
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up delay-100">
              Find Your{" "}
              <span className="text-gradient-hero">Perfect Tutor</span>
              {" "}Today
            </h1>

            <p className="text-lg md:text-xl mb-8 animate-fade-in-up delay-200"
              style={{ color: "hsl(210 60% 82%)" }}>
              Connect with 50,000+ verified tutors, coaching centers & institutions.
              Smart matching by subject, location, mode and budget.
            </p>

            {/* Search bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10 animate-fade-in-up delay-300">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Search subjects, tutors, or locations..."
              className="w-full h-14 pl-5 pr-4 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-accent"
                  style={{
                    background: "hsl(0 0% 100% / 0.95)",
                    color: "hsl(var(--foreground))",
                  }}
                />
              </div>
              <Link to="/find-tutor">
                <Button className="h-14 px-8 rounded-2xl font-semibold text-base border-0 shadow-accent hover:opacity-90 transition-all whitespace-nowrap bg-accent-gradient text-accent-foreground">
                  Find Tutors
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap gap-3 animate-fade-in-up delay-400">
              {["IIT-JEE", "NEET", "CBSE Class 10", "IELTS", "Coding", "Music"].map((tag) => (
                <Link key={tag} to={`/find-tutor?subject=${tag}`}>
                  <span className="px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer hover:bg-white hover:text-primary transition-all"
                    style={{ background: "hsl(0 0% 100% / 0.15)", color: "hsl(210 60% 88%)", border: "1px solid hsl(0 0% 100% / 0.2)" }}>
                    {tag}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA cards floating */}
          <div className="hidden lg:flex flex-col gap-4 absolute right-8 top-1/2 -translate-y-1/2 animate-fade-in-up delay-500">
            {[
              { icon: "👨‍🎓", title: "For Students", desc: "Find & book tutors", href: "/auth?mode=student" },
              { icon: "📚", title: "Become a Tutor", desc: "Earn ₹50k+/month", href: "/auth?mode=tutor" },
              { icon: "🏫", title: "Coaching Center", desc: "List your institute", href: "/auth?mode=institution" },
            ].map((card) => (
              <Link key={card.title} to={card.href}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl cursor-pointer group hover:scale-105 transition-all"
                style={{ background: "hsl(0 0% 100% / 0.1)", backdropFilter: "blur(12px)", border: "1px solid hsl(0 0% 100% / 0.2)" }}>
                <span className="text-2xl">{card.icon}</span>
                <div>
                  <div className="font-semibold text-white text-sm">{card.title}</div>
                  <div className="text-xs" style={{ color: "hsl(210 60% 78%)" }}>{card.desc}</div>
                </div>
                <ChevronRight className="w-4 h-4 ml-2 text-white opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsBar />

      {/* Browse by Subject */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Browse by <span className="text-gradient-primary">Subject</span></h2>
            <p className="text-muted-foreground text-lg">500+ subjects. Find a tutor for anything.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {subjects.map((s) => (
              <Link key={s.name} to={`/find-tutor?subject=${s.name}`}
                className="group flex flex-col items-center gap-2 p-4 rounded-2xl border border-border bg-card hover:border-primary hover:bg-secondary transition-all duration-200 hover:-translate-y-1 cursor-pointer text-center">
                <span className="text-3xl group-hover:scale-110 transition-transform">{s.icon}</span>
                <span className="text-sm font-semibold text-foreground">{s.name}</span>
                <span className="text-xs text-muted-foreground">{s.count}</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/explore">
              <Button variant="outline" className="border-primary text-primary hover:bg-secondary">
                View All Subjects <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tutors */}
      <section className="py-20 bg-primary-subtle">
        <div className="section-container">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="section-title mb-2">Top Rated <span className="text-gradient-primary">Tutors</span></h2>
              <p className="text-muted-foreground">Hand-picked tutors with outstanding reviews</p>
            </div>
            <Link to="/find-tutor">
              <Button variant="outline" className="hidden md:flex border-primary text-primary hover:bg-secondary">
                View All <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleTutors.map((tutor) => (
              <TutorCard key={tutor.id} {...tutor} />
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link to="/find-tutor">
              <Button variant="outline" className="border-primary text-primary hover:bg-secondary">
                View All Tutors <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">How <span className="text-gradient-primary">It Works</span></h2>
            <p className="text-muted-foreground text-lg">Get started in minutes — it's that simple</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="relative text-center group">
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-hero-gradient flex items-center justify-center text-2xl mx-auto mb-4 shadow-md group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <div className="text-xs font-bold text-accent mb-2">{step.step}</div>
                <h3 className="font-display font-bold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium CTA */}
      <section className="py-20 bg-hero-gradient">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
              style={{ background: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
              ⭐ Go Premium & Unlock Everything
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-5">
              Get Direct Access to <br />Your Dream Tutor
            </h2>
            <p className="text-lg mb-8" style={{ color: "hsl(210 60% 82%)" }}>
              Premium members get full contact details, WhatsApp access, in-app chat, certificates, and AI-powered recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth?mode=premium">
                <Button className="h-12 px-8 rounded-xl font-semibold bg-accent-gradient text-accent-foreground border-0 shadow-accent hover:opacity-90">
                  Start Premium — ₹299/mo
                </Button>
              </Link>
              <Link to="/find-tutor">
                <Button variant="outline" className="h-12 px-8 rounded-xl font-semibold"
                  style={{ borderColor: "hsl(0 0% 100% / 0.4)", color: "white", background: "transparent" }}>
                  Browse Free First
                </Button>
              </Link>
            </div>
            <p className="mt-5 text-sm" style={{ color: "hsl(210 60% 70%)" }}>
              Cancel anytime. 3-month and annual plans available at bigger discounts.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="section-title mb-3">Loved by <span className="text-gradient-primary">Thousands</span></h2>
            <p className="text-muted-foreground">Real students, real results</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="tutor-card p-6">
                <div className="flex mb-3">
                  {Array(5).fill(0).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{t.avatar}</span>
                  <div>
                    <div className="font-semibold text-sm text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.grade}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-primary-subtle border-t border-border">
        <div className="section-container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
            Join 2.5 lakh+ students finding their perfect tutor on TutorConnect
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth?mode=student">
              <Button className="h-12 px-8 rounded-xl font-semibold bg-hero-gradient text-white border-0 shadow-md hover:shadow-lg hover:opacity-90">
                Find a Tutor Now <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/auth?mode=tutor">
              <Button variant="outline" className="h-12 px-8 rounded-xl font-semibold border-primary text-primary hover:bg-secondary">
                Become a Tutor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
