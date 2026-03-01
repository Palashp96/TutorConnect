import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard, User, Heart, FileText, Star, LogOut,
  Bell, Zap, ChevronRight, Menu, X, GraduationCap, Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import TutorCard from "@/components/TutorCard";
import tutor1 from "@/assets/tutor-1.jpg";
import tutor2 from "@/assets/tutor-2.jpg";
import student1 from "@/assets/student-1.jpg";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: User, label: "My Profile", id: "profile" },
  { icon: Heart, label: "Saved Tutors", id: "saved" },
  { icon: FileText, label: "My Documents", id: "documents" },
  { icon: Star, label: "My Subscription", id: "subscription" },
  { icon: Bell, label: "Notifications", id: "notifications" },
];

const aiTutors = [
  { id: "1", name: "Priya Sharma", avatar: tutor1, subjects: ["Mathematics", "Physics", "IIT-JEE"], location: "Koramangala, Bengaluru", rating: 4.9, reviews: 248, price: 800, priceUnit: "hour" as const, mode: ["Online 1:1"], experience: 8, isPremium: false, isVerified: true, highlight: "🤖 AI Recommended" },
  { id: "2", name: "Rahul Verma", avatar: tutor2, subjects: ["Chemistry", "Biology", "NEET"], location: "Indiranagar, Bengaluru", rating: 4.8, reviews: 192, price: 600, priceUnit: "hour" as const, mode: ["Online Batch"], experience: 6, isPremium: false, isVerified: true },
];

const activities = [
  { icon: "👀", label: "Viewed Priya Sharma's profile", time: "2h ago" },
  { icon: "💬", label: "Enquiry sent to Rahul Verma", time: "1d ago" },
  { icon: "⭐", label: "Rated Meera Nair — 5 stars", time: "3d ago" },
];

export default function StudentDashboard() {
  const [active, setActive] = useState("dashboard");
  const [sideOpen, setSideOpen] = useState(false);

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-2.5 px-6 py-5 border-b" style={{ borderColor: "hsl(var(--sidebar-border))" }}>
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-accent-foreground" />
        </div>
        <span className="font-display font-bold text-white text-lg">TutorConnect</span>
      </div>
      <div className="px-4 py-4">
        <div className="flex items-center gap-3 p-3 rounded-2xl mb-6" style={{ background: "hsl(var(--sidebar-accent))" }}>
          <img src={student1} alt="Student" className="w-10 h-10 rounded-xl object-cover" />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white truncate">Ananya Mehta</div>
            <div className="text-xs" style={{ color: "hsl(var(--sidebar-foreground) / 0.6)" }}>Class 12 Student</div>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {sidebarItems.map(({ icon: Icon, label, id }) => (
            <button key={id} onClick={() => { setActive(id); setSideOpen(false); }} className={`sidebar-item ${active === id ? "active" : ""}`}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-auto px-4 pb-6">
        <Link to="/"><button className="sidebar-item w-full text-red-400 hover:text-red-300"><LogOut className="w-4 h-4" />Log Out</button></Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="hidden lg:flex flex-col w-64 flex-shrink-0 min-h-screen" style={{ background: "hsl(var(--sidebar-background))" }}>
        <SidebarContent />
      </aside>

      {sideOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-foreground/60 backdrop-blur-sm" onClick={() => setSideOpen(false)} />
          <aside className="relative flex flex-col w-72 flex-shrink-0 min-h-screen animate-slide-in-right" style={{ background: "hsl(var(--sidebar-background))" }}>
            <button onClick={() => setSideOpen(false)} className="absolute top-4 right-4 text-white/60 hover:text-white"><X className="w-5 h-5" /></button>
            <SidebarContent />
          </aside>
        </div>
      )}

      <main className="flex-1 overflow-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 h-16 border-b border-border bg-card/95 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button onClick={() => setSideOpen(true)} className="lg:hidden p-2 rounded-lg text-muted-foreground hover:bg-muted"><Menu className="w-5 h-5" /></button>
            <h1 className="font-display font-bold text-lg text-foreground capitalize">{active}</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/find-tutor"><Button variant="outline" size="sm" className="border-primary text-primary"><Search className="w-4 h-4 mr-1.5" />Find Tutor</Button></Link>
            <img src={student1} alt="" className="w-8 h-8 rounded-lg object-cover" />
          </div>
        </div>

        <div className="p-6">
          {active === "dashboard" && (
            <div className="space-y-6 animate-fade-in-up">
              {/* Welcome */}
              <div className="bg-hero-gradient rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 rounded-full opacity-10" style={{ background: "hsl(var(--accent))", transform: "translate(30%, -30%)" }} />
                <p className="text-white/70 text-sm mb-1">Welcome back,</p>
                <h2 className="font-display text-2xl font-bold text-white">Ananya! 👋</h2>
                <p className="text-white/60 text-sm mt-1 mb-4">You have 3 new tutor recommendations based on your preferences.</p>
                <Link to="/find-tutor">
                  <Button size="sm" className="bg-accent-gradient text-accent-foreground border-0 hover:opacity-90">
                    <Search className="w-4 h-4 mr-2" />Find More Tutors
                  </Button>
                </Link>
              </div>

              {/* Subscription status */}
              <div className="tutor-card p-5 flex items-center justify-between" style={{ borderColor: "hsl(var(--accent) / 0.3)", background: "linear-gradient(135deg, hsl(var(--accent) / 0.06) 0%, hsl(var(--primary) / 0.04) 100%)" }}>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">🔒</span>
                    <span className="font-semibold text-foreground text-sm">Free Plan</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Upgrade to see tutor contact details & start chatting</p>
                </div>
                <Link to="/auth?mode=premium">
                  <Button size="sm" className="bg-accent-gradient text-accent-foreground border-0 hover:opacity-90 whitespace-nowrap">
                    Go Premium
                  </Button>
                </Link>
              </div>

              {/* AI Recommendations */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-accent" />
                  <h3 className="font-display font-semibold text-foreground">AI Recommended for You</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiTutors.map(t => <TutorCard key={t.id} {...t} />)}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="tutor-card p-5">
                <h3 className="font-display font-semibold text-foreground mb-4">Recent Activity</h3>
                <div className="flex flex-col gap-3">
                  {activities.map((a, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                      <span className="text-xl">{a.icon}</span>
                      <div className="flex-1 text-sm text-foreground">{a.label}</div>
                      <span className="text-xs text-muted-foreground flex-shrink-0">{a.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {active !== "dashboard" && (
            <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in-up">
              <div className="text-6xl mb-4">🚧</div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-2 capitalize">{active}</h2>
              <p className="text-muted-foreground mb-6">This section is coming soon. Full backend integration available with Lovable Cloud.</p>
              <Button onClick={() => setActive("dashboard")} className="bg-hero-gradient text-white border-0">Back to Dashboard</Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
