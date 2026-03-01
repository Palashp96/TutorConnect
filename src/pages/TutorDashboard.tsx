import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard, User, BookOpen, DollarSign, Gift, LogOut,
  TrendingUp, Eye, MessageSquare, Wallet, Upload, Bell, Star,
  ChevronRight, Menu, X, GraduationCap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import tutor1 from "@/assets/tutor-1.jpg";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: User, label: "My Profile", id: "profile" },
  { icon: BookOpen, label: "Study Materials", id: "materials" },
  { icon: DollarSign, label: "Earnings & Wallet", id: "earnings" },
  { icon: Gift, label: "Refer & Earn", id: "refer" },
  { icon: Bell, label: "Notifications", id: "notifications" },
];

const stats = [
  { label: "Profile Views", value: "1,248", change: "+12%", icon: Eye, color: "hsl(var(--primary))" },
  { label: "Enquiries", value: "56", change: "+8%", icon: MessageSquare, color: "hsl(142 71% 45%)" },
  { label: "Wallet Balance", value: "₹12,400", change: "Available", icon: Wallet, color: "hsl(var(--accent))" },
  { label: "Avg. Rating", value: "4.9 ★", change: "248 reviews", icon: Star, color: "hsl(38 92% 50%)" },
];

const recentEnquiries = [
  { name: "Arjun S.", subject: "IIT-JEE Mathematics", time: "2h ago", status: "New" },
  { name: "Preethi K.", subject: "Physics Class 12", time: "5h ago", status: "Replied" },
  { name: "Rohit M.", subject: "JEE Advanced", time: "1d ago", status: "Replied" },
];

export default function TutorDashboard() {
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
        {/* Tutor profile mini */}
        <div className="flex items-center gap-3 p-3 rounded-2xl mb-6" style={{ background: "hsl(var(--sidebar-accent))" }}>
          <img src={tutor1} alt="Tutor" className="w-10 h-10 rounded-xl object-cover" />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white truncate">Priya Sharma</div>
            <div className="text-xs" style={{ color: "hsl(var(--sidebar-foreground) / 0.6)" }}>Individual Tutor</div>
          </div>
          <span className="badge-verified ml-auto flex-shrink-0">Verified</span>
        </div>

        {/* Nav items */}
        <nav className="flex flex-col gap-1">
          {sidebarItems.map(({ icon: Icon, label, id }) => (
            <button
              key={id}
              onClick={() => { setActive(id); setSideOpen(false); }}
              className={`sidebar-item ${active === id ? "active" : ""}`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto px-4 pb-6">
        <Link to="/">
          <button className="sidebar-item w-full text-red-400 hover:text-red-300">
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 flex-shrink-0 min-h-screen" style={{ background: "hsl(var(--sidebar-background))" }}>
        <SidebarContent />
      </aside>

      {/* Sidebar - Mobile drawer */}
      {sideOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-foreground/60 backdrop-blur-sm" onClick={() => setSideOpen(false)} />
          <aside className="relative flex flex-col w-72 flex-shrink-0 min-h-screen animate-slide-in-right" style={{ background: "hsl(var(--sidebar-background))" }}>
            <button onClick={() => setSideOpen(false)} className="absolute top-4 right-4 text-white/60 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 h-16 border-b border-border bg-card/95 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button onClick={() => setSideOpen(true)} className="lg:hidden p-2 rounded-lg text-muted-foreground hover:bg-muted">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display font-bold text-lg text-foreground capitalize">{active}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg text-muted-foreground hover:bg-muted">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent" />
            </button>
            <img src={tutor1} alt="" className="w-8 h-8 rounded-lg object-cover" />
          </div>
        </div>

        <div className="p-6">
          {active === "dashboard" && (
            <div className="space-y-6 animate-fade-in-up">
              {/* Welcome */}
              <div className="bg-hero-gradient rounded-3xl p-6 flex items-center justify-between overflow-hidden relative">
                <div className="absolute right-0 top-0 w-32 h-32 rounded-full opacity-10" style={{ background: "hsl(var(--accent))", transform: "translate(30%, -30%)" }} />
                <div>
                  <p className="text-white/70 text-sm mb-1">Good morning,</p>
                  <h2 className="font-display text-2xl font-bold text-white">Priya Sharma! 👋</h2>
                  <p className="text-white/60 text-sm mt-1">Your profile is getting great attention this week.</p>
                </div>
                <div className="hidden sm:flex flex-col items-end gap-2">
                  <span className="badge-premium">Premium Tutor</span>
                  <Button size="sm" className="bg-accent-gradient text-accent-foreground border-0 hover:opacity-90">
                    Update Profile
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map(({ label, value, change, icon: Icon, color }) => (
                  <div key={label} className="tutor-card p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: color + "18" }}>
                        <Icon className="w-4.5 h-4.5" style={{ color }} />
                      </div>
                      <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{change}</span>
                    </div>
                    <div className="font-display text-2xl font-bold text-foreground mb-0.5">{value}</div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Enquiries */}
                <div className="tutor-card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-semibold text-foreground">Recent Enquiries</h3>
                    <button className="text-xs text-primary hover:underline">View all</button>
                  </div>
                  <div className="flex flex-col gap-3">
                    {recentEnquiries.map((e, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                          {e.name[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-foreground">{e.name}</div>
                          <div className="text-xs text-muted-foreground truncate">{e.subject}</div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className={`text-xs font-medium px-2 py-0.5 rounded-full ${e.status === "New" ? "bg-accent/15 text-accent-dark" : "bg-muted text-muted-foreground"}`}>
                            {e.status}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">{e.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="tutor-card p-5">
                  <h3 className="font-display font-semibold text-foreground mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { icon: "📤", label: "Upload Material", desc: "Add notes/PDFs" },
                      { icon: "🎥", label: "Demo Class", desc: "Schedule session" },
                      { icon: "🏦", label: "Add Bank", desc: "Setup withdrawal" },
                      { icon: "💸", label: "Withdraw", desc: "Transfer earnings" },
                    ].map(a => (
                      <button key={a.label} className="flex flex-col items-start p-3 rounded-xl border border-border hover:border-primary hover:bg-secondary transition-all text-left group">
                        <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">{a.icon}</span>
                        <span className="text-sm font-semibold text-foreground">{a.label}</span>
                        <span className="text-xs text-muted-foreground">{a.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Withdraw card */}
              <div className="tutor-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                style={{ background: "linear-gradient(135deg, hsl(var(--accent) / 0.08) 0%, hsl(var(--primary) / 0.05) 100%)", borderColor: "hsl(var(--accent) / 0.3)" }}>
                <div>
                  <p className="text-sm text-muted-foreground">Available for withdrawal</p>
                  <p className="font-display text-3xl font-bold text-foreground mt-1">₹12,400</p>
                  <p className="text-xs text-muted-foreground mt-1">Next payout: 5th March 2025</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-secondary">
                    Transaction History
                  </Button>
                  <Button size="sm" className="bg-accent-gradient text-accent-foreground border-0 hover:opacity-90">
                    Withdraw Now
                  </Button>
                </div>
              </div>
            </div>
          )}

          {active !== "dashboard" && (
            <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in-up">
              <div className="text-6xl mb-4">🚧</div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-2 capitalize">{active}</h2>
              <p className="text-muted-foreground mb-6">This section is coming soon. Full backend integration available with Lovable Cloud.</p>
              <Button onClick={() => setActive("dashboard")} className="bg-hero-gradient text-white border-0">
                Back to Dashboard
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
