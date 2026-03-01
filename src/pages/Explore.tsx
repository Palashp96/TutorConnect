import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TrendingUp, BookOpen, Star, ChevronRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import tutor1 from "@/assets/tutor-1.jpg";
import tutor2 from "@/assets/tutor-2.jpg";

const trendingSubjects = [
  { name: "IIT-JEE Maths", icon: "📐", growth: "+32%", tutors: 1240 },
  { name: "NEET Biology", icon: "🧬", growth: "+28%", tutors: 980 },
  { name: "Python & AI", icon: "🤖", growth: "+45%", tutors: 620 },
  { name: "IELTS English", icon: "🌍", growth: "+22%", tutors: 540 },
  { name: "CA Foundation", icon: "📊", growth: "+18%", tutors: 420 },
  { name: "Music & Arts", icon: "🎸", growth: "+15%", tutors: 380 },
];

const blogPosts = [
  { title: "How to Choose the Right Tutor for JEE 2025", tag: "JEE", readTime: "5 min", date: "Feb 10, 2025" },
  { title: "Top 10 Study Techniques That Actually Work", tag: "Study Tips", readTime: "7 min", date: "Feb 5, 2025" },
  { title: "Online vs. Offline Tutoring — What's Best for You?", tag: "Guide", readTime: "4 min", date: "Jan 28, 2025" },
  { title: "Understanding NEET 2025: Everything You Need", tag: "NEET", readTime: "8 min", date: "Jan 20, 2025" },
];

const topRatedTutors = [
  { name: "Priya Sharma", subject: "Mathematics", rating: 4.9, reviews: 248, avatar: tutor1, badge: "🏆 #1 in Math" },
  { name: "Rahul Verma", subject: "Chemistry", rating: 4.8, reviews: 192, avatar: tutor2, badge: "⭐ Top NEET" },
  { name: "Meera Nair", subject: "English", rating: 4.7, reviews: 156, avatar: tutor1, badge: "🌟 IELTS Expert" },
];

export default function Explore() {
  const [activeTab, setActiveTab] = useState<"trending" | "tutors" | "blog">("trending");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <div className="bg-hero-gradient py-14">
        <div className="section-container text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Explore & Discover
          </h1>
          <p style={{ color: "hsl(210 60% 80%)" }} className="text-lg max-w-xl mx-auto">
            Trending subjects, top-rated tutors, and expert tips to supercharge your learning
          </p>
          {/* Tabs */}
          <div className="flex justify-center gap-2 mt-8">
            {[{ id: "trending", label: "🔥 Trending" }, { id: "tutors", label: "⭐ Top Tutors" }, { id: "blog", label: "📖 Blog" }].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${activeTab === tab.id ? "bg-accent text-accent-foreground" : "text-white/70 hover:text-white"}`}
                style={activeTab !== tab.id ? { background: "hsl(0 0% 100% / 0.1)" } : {}}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="section-container py-16">
        {activeTab === "trending" && (
          <div className="animate-fade-in-up">
            <h2 className="section-title mb-2">Trending <span className="text-gradient-primary">Subjects</span></h2>
            <p className="text-muted-foreground mb-8">What students are searching for right now</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {trendingSubjects.map((s, i) => (
                <Link key={s.name} to={`/find-tutor?subject=${s.name}`}>
                  <div className="tutor-card p-5 flex items-center gap-4 cursor-pointer">
                    <div className="w-14 h-14 rounded-2xl bg-primary-subtle flex items-center justify-center text-3xl flex-shrink-0">
                      {s.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground">{s.name}</h3>
                      <p className="text-sm text-muted-foreground">{s.tutors.toLocaleString()} tutors available</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{s.growth}</span>
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {activeTab === "tutors" && (
          <div className="animate-fade-in-up">
            <h2 className="section-title mb-2">Top Rated <span className="text-gradient-primary">Tutors</span></h2>
            <p className="text-muted-foreground mb-8">Consistently 5-star tutors loved by thousands</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topRatedTutors.map((t, idx) => (
                <div key={t.name} className="tutor-card p-6 text-center">
                  <div className="relative inline-block mb-4">
                    <img src={t.avatar} alt={t.name} className="w-20 h-20 rounded-2xl object-cover mx-auto" />
                    <span className="absolute -top-2 -right-2 text-xl">{idx === 0 ? "🥇" : idx === 1 ? "🥈" : "🥉"}</span>
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-1">{t.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{t.subject}</p>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    {Array(5).fill(0).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                    <span className="text-sm font-bold text-accent ml-1">{t.rating}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">({t.reviews} reviews)</p>
                  <span className="badge-premium inline-block mb-4">{t.badge}</span>
                  <Link to={`/tutor/${t.name}`} className="block">
                    <Button variant="outline" size="sm" className="w-full border-primary text-primary hover:bg-secondary">
                      View Profile
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/find-tutor">
                <Button className="bg-hero-gradient text-white border-0 shadow-md hover:opacity-90">
                  Browse All Tutors <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        )}

        {activeTab === "blog" && (
          <div className="animate-fade-in-up">
            <h2 className="section-title mb-2">Expert <span className="text-gradient-primary">Articles</span></h2>
            <p className="text-muted-foreground mb-8">Tips, guides, and insights for students</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts.map((post) => (
                <div key={post.title} className="tutor-card p-6 cursor-pointer group">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">{post.tag}</span>
                    <span className="text-xs text-muted-foreground">{post.readTime} read</span>
                    <span className="text-xs text-muted-foreground ml-auto">{post.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-4 group-hover:text-primary transition-colors leading-snug">{post.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-primary font-medium">
                    <BookOpen className="w-4 h-4" />
                    Read Article <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
