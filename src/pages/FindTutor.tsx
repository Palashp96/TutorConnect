import { useState } from "react";
import { Search, SlidersHorizontal, MapPin, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TutorCard from "@/components/TutorCard";
import tutor1 from "@/assets/tutor-1.jpg";
import tutor2 from "@/assets/tutor-2.jpg";

const allTutors = [
  { id: "1", name: "Priya Sharma", avatar: tutor1, subjects: ["Mathematics", "Physics", "IIT-JEE"], location: "Koramangala, Bengaluru", rating: 4.9, reviews: 248, price: 800, priceUnit: "hour" as const, mode: ["Online 1:1", "Home Visit"], experience: 8, isPremium: false, isVerified: true, highlight: "🏆 Top Rated" },
  { id: "2", name: "Rahul Verma", avatar: tutor2, subjects: ["Chemistry", "Biology", "NEET"], location: "Indiranagar, Bengaluru", rating: 4.8, reviews: 192, price: 600, priceUnit: "hour" as const, mode: ["Online Batch", "Coaching Center"], experience: 6, isPremium: false, isVerified: true },
  { id: "3", name: "Meera Nair", avatar: tutor1, subjects: ["English", "Communication", "IELTS"], location: "HSR Layout, Bengaluru", rating: 4.7, reviews: 156, price: 500, priceUnit: "hour" as const, mode: ["Online 1:1"], experience: 5, isPremium: false, isVerified: true },
  { id: "4", name: "Aditya Kumar", avatar: tutor2, subjects: ["Computer Science", "Python", "Data Science"], location: "Whitefield, Bengaluru", rating: 4.6, reviews: 134, price: 700, priceUnit: "hour" as const, mode: ["Online 1:1", "Online Batch"], experience: 7, isPremium: false, isVerified: true, highlight: "⚡ In Demand" },
  { id: "5", name: "Lakshmi Iyer", avatar: tutor1, subjects: ["Accounts", "Economics", "CA Foundation"], location: "JP Nagar, Bengaluru", rating: 4.8, reviews: 209, price: 550, priceUnit: "hour" as const, mode: ["Home Visit", "Coaching Center"], experience: 10, isPremium: false, isVerified: true },
  { id: "6", name: "Suresh Patil", avatar: tutor2, subjects: ["Hindi", "Sanskrit", "Social Science"], location: "Malleswaram, Bengaluru", rating: 4.5, reviews: 98, price: 350, priceUnit: "hour" as const, mode: ["Home Visit", "Online 1:1"], experience: 4, isPremium: false, isVerified: false },
];

const subjectOptions = ["All Subjects", "Mathematics", "Physics", "Chemistry", "Biology", "English", "Computer Science", "Economics", "Hindi", "NEET", "IIT-JEE", "IELTS"];
const modeOptions = ["All Modes", "Online 1:1", "Online Batch", "Home Visit", "Coaching Center"];
const budgetOptions = ["Any Budget", "Under ₹300", "₹300-₹600", "₹600-₹1000", "Above ₹1000"];
const sortOptions = ["Relevance", "Rating (High to Low)", "Price (Low to High)", "Price (High to Low)", "Experience"];

export default function FindTutor() {
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("All Subjects");
  const [mode, setMode] = useState("All Modes");
  const [budget, setBudget] = useState("Any Budget");
  const [sort, setSort] = useState("Relevance");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = allTutors.filter(t => {
    const q = search.toLowerCase();
    const matchSearch = !q || t.name.toLowerCase().includes(q) || t.subjects.some(s => s.toLowerCase().includes(q)) || t.location.toLowerCase().includes(q);
    const matchSubject = subject === "All Subjects" || t.subjects.some(s => s.includes(subject));
    const matchMode = mode === "All Modes" || t.mode.some(m => m === mode);
    return matchSearch && matchSubject && matchMode;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <div className="bg-hero-gradient py-12">
        <div className="section-container">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">Find Your Perfect Tutor</h1>
          <p className="mb-6" style={{ color: "hsl(210 60% 80%)" }}>50,000+ verified tutors across India</p>

          {/* Search */}
          <div className="flex gap-3 max-w-2xl">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by subject, name, or location..."
                className="w-full h-12 pl-11 pr-4 rounded-xl text-sm outline-none focus:ring-2 focus:ring-accent"
                style={{ background: "hsl(0 0% 100% / 0.95)", color: "hsl(var(--foreground))" }}
              />
            </div>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="h-12 px-4 rounded-xl border-0 gap-2"
              style={{ background: "hsl(0 0% 100% / 0.15)", color: "white", backdropFilter: "blur(8px)" }}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        {/* Filter Bar */}
        <div className="flex flex-wrap gap-3 mb-6">
          <select value={subject} onChange={e => setSubject(e.target.value)}
            className="px-4 py-2 rounded-xl text-sm border border-border bg-card text-foreground cursor-pointer outline-none focus:ring-2 focus:ring-primary">
            {subjectOptions.map(o => <option key={o}>{o}</option>)}
          </select>
          <select value={mode} onChange={e => setMode(e.target.value)}
            className="px-4 py-2 rounded-xl text-sm border border-border bg-card text-foreground cursor-pointer outline-none focus:ring-2 focus:ring-primary">
            {modeOptions.map(o => <option key={o}>{o}</option>)}
          </select>
          <select value={budget} onChange={e => setBudget(e.target.value)}
            className="px-4 py-2 rounded-xl text-sm border border-border bg-card text-foreground cursor-pointer outline-none focus:ring-2 focus:ring-primary">
            {budgetOptions.map(o => <option key={o}>{o}</option>)}
          </select>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-muted-foreground">Sort:</span>
            <select value={sort} onChange={e => setSort(e.target.value)}
              className="px-3 py-2 rounded-xl text-sm border border-border bg-card text-foreground cursor-pointer outline-none">
              {sortOptions.map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>

        {/* Results header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> tutors
            {subject !== "All Subjects" && <> for <span className="font-semibold text-primary">{subject}</span></>}
          </p>
          {search && (
            <button onClick={() => setSearch("")} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              <X className="w-3.5 h-3.5" /> Clear search
            </button>
          )}
        </div>

        {/* Premium Banner */}
        <div className="mb-8 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between"
          style={{ background: "linear-gradient(135deg, hsl(var(--primary) / 0.08) 0%, hsl(var(--accent) / 0.08) 100%)", border: "1px solid hsl(var(--accent) / 0.25)" }}>
          <div>
            <p className="font-semibold text-foreground text-sm">🔒 Contact details hidden for free users</p>
            <p className="text-xs text-muted-foreground mt-0.5">Upgrade to Premium to view phone numbers, WhatsApp & start chatting</p>
          </div>
          <Button size="sm" className="bg-accent-gradient text-accent-foreground border-0 whitespace-nowrap hover:opacity-90 flex-shrink-0">
            Unlock Premium — ₹299/mo
          </Button>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(tutor => <TutorCard key={tutor.id} {...tutor} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 block">🔍</span>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">No tutors found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search query</p>
            <Button className="mt-6 bg-hero-gradient text-white border-0" onClick={() => { setSearch(""); setSubject("All Subjects"); setMode("All Modes"); }}>
              Clear All Filters
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
