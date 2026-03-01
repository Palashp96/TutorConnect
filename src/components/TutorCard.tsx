import { Star, MapPin, BookOpen, Clock, BadgeCheck, MessageCircle, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";

interface TutorCardProps {
  id: string;
  name: string;
  avatar: string;
  subjects: string[];
  location: string;
  rating: number;
  reviews: number;
  price: number;
  priceUnit?: "hour" | "month";
  mode: string[];
  experience: number;
  isPremium?: boolean;
  isVerified?: boolean;
  bio?: string;
  highlight?: string;
}

export default function TutorCard({
  id, name, avatar, subjects, location, rating, reviews,
  price, priceUnit = "hour", mode, experience, isPremium,
  isVerified, bio, highlight
}: TutorCardProps) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="tutor-card overflow-hidden group">
      {/* Top strip */}
      {highlight && (
        <div className="px-4 py-1.5 text-xs font-semibold text-center"
          style={{ background: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
          {highlight}
        </div>
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex gap-4">
          <div className="relative flex-shrink-0">
            <img
              src={avatar}
              alt={name}
              className="w-16 h-16 rounded-2xl object-cover"
            />
            {isVerified && (
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent flex items-center justify-center shadow-sm">
                <BadgeCheck className="w-3.5 h-3.5" style={{ color: "hsl(var(--accent-foreground))" }} />
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display font-semibold text-base text-foreground truncate">{name}</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? "fill-accent text-accent" : "fill-muted text-muted-foreground"}`} />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-accent">{rating}</span>
                  <span className="text-xs text-muted-foreground">({reviews})</span>
                </div>
              </div>
              <button
                onClick={() => setSaved(!saved)}
                className={`p-1.5 rounded-lg transition-all ${saved ? "text-red-500" : "text-muted-foreground hover:text-red-400"}`}
              >
                <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              <span className="text-xs text-muted-foreground truncate">{location}</span>
            </div>
          </div>
        </div>

        {/* Subjects */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {subjects.slice(0, 4).map((s) => (
            <span key={s} className="px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
              {s}
            </span>
          ))}
          {subjects.length > 4 && (
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
              +{subjects.length - 4} more
            </span>
          )}
        </div>

        {/* Mode badges */}
        <div className="flex flex-wrap gap-1.5 mt-2">
          {mode.map((m) => (
            <span key={m} className={`badge-${m.toLowerCase().includes("online") ? "online" : "verified"}`}>
              {m}
            </span>
          ))}
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{experience}y exp</span>
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{subjects.length} subjects</span>
          </div>
          <div className="ml-auto">
            <span className="font-display font-bold text-lg text-primary">₹{price.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground">/{priceUnit}</span>
          </div>
        </div>

        {/* CTA */}
        <div className="flex gap-2 mt-4">
          <Link to={`/tutor/${id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full border-primary text-primary hover:bg-secondary">
              View Profile
            </Button>
          </Link>
          {isPremium ? (
            <Button size="sm" className="flex-1 bg-hero-gradient text-white border-0">
              <MessageCircle className="w-3.5 h-3.5 mr-1" />
              Contact
            </Button>
          ) : (
            <Link to="/auth?mode=premium" className="flex-1">
              <Button size="sm" className="w-full bg-accent-gradient text-accent-foreground border-0 hover:opacity-90">
                🔒 Unlock
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
