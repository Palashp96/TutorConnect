import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, Video, Calendar, CheckCircle, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import tutor1 from "@/assets/tutor-1.jpg";
import tutor2 from "@/assets/tutor-2.jpg";

const counsellors = [
  {
    name: "Dr. Anita Menon", avatar: tutor1, speciality: "Engineering & Tech Careers",
    experience: 12, rating: 4.9, reviews: 320, price: 999,
    expertise: ["IIT/NIT Admissions", "Computer Science", "MBA Prep", "Abroad Studies"],
    slots: ["Today 4:00 PM", "Tomorrow 11:00 AM", "Thu 3:00 PM"],
  },
  {
    name: "Mr. Sameer Joshi", avatar: tutor2, speciality: "Medical & Healthcare",
    experience: 10, rating: 4.8, reviews: 280, price: 799,
    expertise: ["NEET Guidance", "MBBS Abroad", "Allied Health", "PG Medical"],
    slots: ["Today 6:00 PM", "Tomorrow 2:00 PM", "Fri 10:00 AM"],
  },
];

export default function Career() {
  const [selected, setSelected] = useState<number | null>(null);
  const [slot, setSlot] = useState("");
  const [booked, setBooked] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div className="bg-hero-gradient py-14">
        <div className="section-container text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-5" style={{ background: "hsl(var(--accent) / 0.2)", color: "hsl(var(--accent-light))", border: "1px solid hsl(var(--accent) / 0.4)" }}>
            🎯 Career Counselling
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Chart Your Path to Success
          </h1>
          <p style={{ color: "hsl(210 60% 80%)" }} className="text-lg max-w-xl mx-auto">
            Book a 1:1 video session with expert career counsellors. Get personalized guidance for college admissions, career paths, and study abroad.
          </p>
        </div>
      </div>

      <div className="section-container py-16">
        {/* How it works */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {[
            { icon: "🔍", step: "1", title: "Choose a Counsellor", desc: "Browse profiles by speciality and book a slot" },
            { icon: "🎥", step: "2", title: "Video Session", desc: "30-min 1:1 video call with your counsellor" },
            { icon: "📋", step: "3", title: "Get Your Roadmap", desc: "Receive a personalized career action plan" },
          ].map(s => (
            <div key={s.step} className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-hero-gradient flex items-center justify-center text-2xl mx-auto mb-3 shadow-md">{s.icon}</div>
              <div className="text-xs font-bold text-accent mb-1">STEP {s.step}</div>
              <h3 className="font-display font-semibold text-foreground mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Counsellors */}
        <h2 className="section-title mb-2">Expert <span className="text-gradient-primary">Counsellors</span></h2>
        <p className="text-muted-foreground mb-8">Verified professionals with 10+ years of guidance experience</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {counsellors.map((c, i) => (
            <div key={c.name} className={`tutor-card p-6 ${selected === i ? "ring-2 ring-primary" : ""}`}>
              <div className="flex gap-4 mb-5">
                <img src={c.avatar} alt={c.name} className="w-16 h-16 rounded-2xl object-cover flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-display font-bold text-foreground">{c.name}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{c.speciality}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array(5).fill(0).map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" />)}
                    </div>
                    <span className="text-xs font-bold text-accent">{c.rating}</span>
                    <span className="text-xs text-muted-foreground">({c.reviews})</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-display font-bold text-xl text-primary">₹{c.price}</div>
                  <div className="text-xs text-muted-foreground">/session</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {c.expertise.map(e => (
                  <span key={e} className="px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">{e}</span>
                ))}
              </div>
              <div className="mb-5">
                <p className="text-xs font-semibold text-foreground mb-2">Available Slots:</p>
                <div className="flex flex-wrap gap-2">
                  {c.slots.map(s => (
                    <button
                      key={s}
                      onClick={() => { setSelected(i); setSlot(s); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${selected === i && slot === s ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
                    >
                      <Clock className="w-3 h-3 inline mr-1" />{s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Link to={`/tutor/${i + 1}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full border-primary text-primary hover:bg-secondary">
                    <Video className="w-3.5 h-3.5 mr-1.5" />
                    View Profile
                  </Button>
                </Link>
                <Button size="sm" className="flex-1 bg-hero-gradient text-white border-0 hover:opacity-90"
                  onClick={() => { setSelected(i); setSlot(c.slots[0]); setBooked(false); }}>
                  Book Session
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Booking confirmation */}
        {selected !== null && slot && !booked && (
          <div className="tutor-card p-8 max-w-lg mx-auto animate-fade-in-up">
            <h3 className="font-display font-bold text-xl text-foreground mb-1">Confirm Booking</h3>
            <p className="text-muted-foreground text-sm mb-6">
              Session with <span className="font-semibold text-foreground">{counsellors[selected].name}</span> at <span className="font-semibold text-primary">{slot}</span>
            </p>
            <div className="flex flex-col gap-4 mb-6">
              <div>
                <Label className="text-sm font-medium mb-1.5 block">Your Name</Label>
                <Input placeholder="Enter your name" className="h-11 rounded-xl" />
              </div>
              <div>
                <Label className="text-sm font-medium mb-1.5 block">Your Goal</Label>
                <Input placeholder="e.g. IIT JEE guidance, career change..." className="h-11 rounded-xl" />
              </div>
            </div>
            <Button className="w-full h-12 rounded-xl bg-hero-gradient text-white border-0 shadow-md hover:opacity-90"
              onClick={() => setBooked(true)}>
              Confirm & Pay ₹{counsellors[selected].price}
            </Button>
          </div>
        )}

        {booked && (
          <div className="tutor-card p-8 max-w-lg mx-auto text-center animate-fade-in-up">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-9 h-9 text-green-600" />
            </div>
            <h3 className="font-display font-bold text-2xl text-foreground mb-2">Session Booked! 🎉</h3>
            <p className="text-muted-foreground text-sm mb-6">Your video session with {counsellors[selected!].name} is confirmed for <span className="font-semibold text-primary">{slot}</span>. A confirmation has been sent to your number.</p>
            <Button className="bg-hero-gradient text-white border-0" onClick={() => { setBooked(false); setSelected(null); setSlot(""); }}>
              Book Another Session
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
