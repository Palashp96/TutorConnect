import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, MapPin, Clock, BookOpen, BadgeCheck, MessageCircle, Phone, Mail, ArrowLeft, Calendar, Award, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import tutor1 from "@/assets/tutor-1.jpg";
import tutor2 from "@/assets/tutor-2.jpg";

const tutorsData: Record<string, any> = {
  "1": {
    name: "Priya Sharma", avatar: tutor1,
    subjects: ["Mathematics", "Physics", "IIT-JEE"],
    location: "Koramangala, Bengaluru", rating: 4.9, reviews: 248,
    price: 800, priceUnit: "hour", mode: ["Online 1:1", "Home Visit"],
    experience: 8, isVerified: true,
    bio: "Passionate Mathematics and Physics educator with 8+ years of experience coaching IIT-JEE aspirants. Graduated from IIT Madras with a B.Tech in Engineering. My students have consistently scored in the top 1% in JEE Main & Advanced.",
    qualifications: [
      { degree: "B.Tech in Engineering", institute: "IIT Madras", year: 2016, percentage: "9.2 CGPA" },
      { degree: "M.Sc Mathematics", institute: "IISc Bangalore", year: 2018, percentage: "9.5 CGPA" },
    ],
    experienceList: [
      { role: "Senior Faculty", org: "FIITJEE Bengaluru", period: "2018 – 2022", details: "Led JEE Mathematics batch of 120+ students" },
      { role: "Independent Tutor", org: "Self-employed", period: "2022 – Present", details: "1:1 and small batch coaching for JEE/NEET aspirants" },
    ],
    availability: ["Mon 4–8 PM", "Tue 4–8 PM", "Wed 10 AM–1 PM", "Thu 4–8 PM", "Sat 9 AM–1 PM"],
    reviewsList: [
      { name: "Ananya M.", rating: 5, text: "Priya ma'am is the best! My JEE rank improved from 15k to 2.5k.", date: "2 weeks ago" },
      { name: "Ravi K.", rating: 5, text: "Excellent conceptual clarity. Best Physics tutor in Bengaluru.", date: "1 month ago" },
      { name: "Sneha P.", rating: 4, text: "Very dedicated and patient. Highly recommend for Class 11-12 Math.", date: "2 months ago" },
    ],
  },
  "2": {
    name: "Rahul Verma", avatar: tutor2,
    subjects: ["Chemistry", "Biology", "NEET"],
    location: "Indiranagar, Bengaluru", rating: 4.8, reviews: 192,
    price: 600, priceUnit: "hour", mode: ["Online Batch", "Coaching Center"],
    experience: 6, isVerified: true,
    bio: "Dedicated Biology and Chemistry teacher specializing in NEET preparation. 6+ years of coaching experience with a track record of 50+ students clearing NEET every year.",
    qualifications: [
      { degree: "MBBS", institute: "JIPMER Puducherry", year: 2017, percentage: "78%" },
    ],
    experienceList: [
      { role: "NEET Faculty", org: "Aakash Institute", period: "2017 – 2021", details: "Biology & Chemistry faculty for NEET batches" },
      { role: "Founder & Tutor", org: "BioEdge Coaching", period: "2021 – Present", details: "Running own coaching center in Indiranagar" },
    ],
    availability: ["Mon 5–9 PM", "Wed 5–9 PM", "Fri 5–9 PM", "Sat 10 AM–2 PM", "Sun 10 AM–2 PM"],
    reviewsList: [
      { name: "Priya S.", rating: 5, text: "Rahul sir's biology classes are exceptional. Got AIR 450 in NEET!", date: "3 weeks ago" },
      { name: "Karthik M.", rating: 4, text: "Great teaching style. Makes complex chemistry topics easy.", date: "1 month ago" },
    ],
  },
};

// Fallback for IDs not in the map
const fallbackTutor = {
  name: "Tutor", avatar: tutor1, subjects: ["General"], location: "India",
  rating: 4.5, reviews: 50, price: 500, priceUnit: "hour", mode: ["Online 1:1"],
  experience: 3, isVerified: false,
  bio: "Experienced tutor providing quality education.",
  qualifications: [{ degree: "B.Ed", institute: "University", year: 2020, percentage: "75%" }],
  experienceList: [{ role: "Tutor", org: "Self-employed", period: "2020 – Present", details: "Private tutoring" }],
  availability: ["Mon–Fri 4–8 PM"],
  reviewsList: [],
};

export default function TutorProfile() {
  const { id } = useParams<{ id: string }>();
  const tutor = tutorsData[id || ""] || { ...fallbackTutor, name: `Tutor #${id}` };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Back + Header */}
      <div className="bg-hero-gradient py-10">
        <div className="section-container">
          <Link to="/find-tutor" className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 hover:opacity-80 transition-opacity" style={{ color: "hsl(210 60% 85%)" }}>
            <ArrowLeft className="w-4 h-4" /> Back to Search
          </Link>
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="relative flex-shrink-0">
              <img src={tutor.avatar} alt={tutor.name} className="w-24 h-24 rounded-2xl object-cover border-4" style={{ borderColor: "hsl(0 0% 100% / 0.3)" }} />
              {tutor.isVerified && (
                <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-accent flex items-center justify-center shadow">
                  <BadgeCheck className="w-4 h-4" style={{ color: "hsl(var(--accent-foreground))" }} />
                </span>
              )}
            </div>
            <div className="flex-1">
              <h1 className="font-display text-3xl font-bold text-white mb-1">{tutor.name}</h1>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex">{Array(5).fill(0).map((_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.floor(tutor.rating) ? "fill-accent text-accent" : "fill-muted text-muted-foreground"}`} />)}</div>
                <span className="text-sm font-bold text-accent">{tutor.rating}</span>
                <span className="text-sm" style={{ color: "hsl(210 60% 80%)" }}>({tutor.reviews} reviews)</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm" style={{ color: "hsl(210 60% 80%)" }}>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{tutor.location}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{tutor.experience}y experience</span>
                <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" />{tutor.subjects.length} subjects</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 flex-shrink-0">
              <div className="text-right">
                <span className="font-display font-bold text-2xl text-white">₹{tutor.price}</span>
                <span className="text-sm" style={{ color: "hsl(210 60% 80%)" }}>/{tutor.priceUnit}</span>
              </div>
              <Button className="bg-accent-gradient text-accent-foreground border-0 hover:opacity-90">
                <MessageCircle className="w-4 h-4 mr-1.5" /> Contact Tutor
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Bio */}
            <div className="tutor-card p-6">
              <h2 className="font-display font-bold text-lg text-foreground mb-3">About</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{tutor.bio}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {tutor.subjects.map((s: string) => (
                  <span key={s} className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">{s}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {tutor.mode.map((m: string) => (
                  <span key={m} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">{m}</span>
                ))}
              </div>
            </div>

            {/* Qualifications */}
            <div className="tutor-card p-6">
              <h2 className="font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" /> Qualifications
              </h2>
              <div className="space-y-4">
                {tutor.qualifications.map((q: any, i: number) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-muted/50">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-foreground">{q.degree}</div>
                      <div className="text-xs text-muted-foreground">{q.institute} • {q.year} • {q.percentage}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="tutor-card p-6">
              <h2 className="font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Experience
              </h2>
              <div className="space-y-4">
                {tutor.experienceList.map((e: any, i: number) => (
                  <div key={i} className="border-l-2 border-primary/30 pl-4">
                    <div className="font-semibold text-sm text-foreground">{e.role}</div>
                    <div className="text-xs text-primary font-medium">{e.org}</div>
                    <div className="text-xs text-muted-foreground">{e.period}</div>
                    <div className="text-sm text-muted-foreground mt-1">{e.details}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="tutor-card p-6">
              <h2 className="font-display font-bold text-lg text-foreground mb-4">Reviews ({tutor.reviewsList.length})</h2>
              {tutor.reviewsList.length > 0 ? (
                <div className="space-y-4">
                  {tutor.reviewsList.map((r: any, i: number) => (
                    <div key={i} className="p-4 rounded-xl bg-muted/50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-semibold text-sm text-foreground">{r.name}</div>
                        <div className="text-xs text-muted-foreground">{r.date}</div>
                      </div>
                      <div className="flex mb-2">{Array(5).fill(0).map((_, j) => <Star key={j} className={`w-3.5 h-3.5 ${j < r.rating ? "fill-accent text-accent" : "fill-muted text-muted-foreground"}`} />)}</div>
                      <p className="text-sm text-muted-foreground">{r.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No reviews yet.</p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Book demo */}
            <div className="tutor-card p-6">
              <h3 className="font-display font-bold text-foreground mb-3">Book a Free Demo</h3>
              <p className="text-sm text-muted-foreground mb-4">Try a 30-min demo class before committing.</p>
              <Button className="w-full bg-hero-gradient text-white border-0 hover:opacity-90">
                <Calendar className="w-4 h-4 mr-1.5" /> Schedule Demo
              </Button>
            </div>

            {/* Availability */}
            <div className="tutor-card p-6">
              <h3 className="font-display font-bold text-foreground mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" /> Availability
              </h3>
              <div className="space-y-2">
                {tutor.availability.map((slot: string, i: number) => (
                  <div key={i} className="px-3 py-2 rounded-lg text-xs font-medium border border-border text-muted-foreground">
                    {slot}
                  </div>
                ))}
              </div>
            </div>

            {/* Premium unlock */}
            <div className="tutor-card p-6" style={{ background: "linear-gradient(135deg, hsl(var(--primary) / 0.05), hsl(var(--accent) / 0.05))" }}>
              <h3 className="font-display font-bold text-foreground mb-2">🔒 Unlock Full Access</h3>
              <p className="text-xs text-muted-foreground mb-4">Get phone number, WhatsApp, certificates, and in-app chat with Premium.</p>
              <Link to="/auth?mode=premium">
                <Button className="w-full bg-accent-gradient text-accent-foreground border-0 hover:opacity-90" size="sm">
                  Upgrade to Premium — ₹299/mo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
