import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { GraduationCap, ArrowLeft, Phone, Eye, EyeOff, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "../assets/logo.png";


type AuthMode = "login" | "register" | "student" | "tutor" | "institution" | "premium";
type Step = "phone" | "otp" | "details";

const plans = [
  { id: "monthly", label: "Monthly", price: "₹299", period: "/month", savings: null },
  { id: "quarterly", label: "3 Months", price: "₹749", period: "/3 months", savings: "Save 17%" },
  { id: "annual", label: "Annual", price: "₹2,399", period: "/year", savings: "Save 33%", popular: true },
];

export default function Auth() {
  const [params] = useSearchParams();
  const mode = (params.get("mode") || "login") as AuthMode;
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [role, setRole] = useState<"student" | "tutor" | "institution">(
    mode === "tutor" ? "tutor" : mode === "institution" ? "institution" : "student"
  );
  const [selectedPlan, setSelectedPlan] = useState("annual");
  const [countdown, setCountdown] = useState(0);

  const handleSendOtp = () => {
    if (phone.length >= 10) {
      setStep("otp");
      setCountdown(300);
    }
  };

  const handleVerifyOtp = () => {
    if (otp.length === 6) {
      setStep("details");
    }
  };

  if (mode === "premium") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-lg">
            <div className="bg-hero-gradient px-8 py-8 text-center">
              <div className="text-3xl mb-3">⭐</div>
              <h2 className="font-display text-2xl font-bold text-white mb-2">Unlock Premium Access</h2>
              <p style={{ color: "hsl(210 60% 80%)" }} className="text-sm">Get full contact details, WhatsApp, in-app chat & AI matching</p>
            </div>
            <div className="p-8">
              <div className="flex flex-col gap-3 mb-8">
                {plans.map(plan => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`flex items-center justify-between px-5 py-4 rounded-2xl border-2 transition-all ${selectedPlan === plan.id ? "border-primary bg-secondary" : "border-border bg-muted/30 hover:border-primary/40"}`}
                  >
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-foreground">{plan.label}</span>
                        {plan.popular && <span className="badge-premium">Most Popular</span>}
                      </div>
                      {plan.savings && <span className="text-xs text-green-600 font-medium">{plan.savings}</span>}
                    </div>
                    <div className="text-right">
                      <div className="font-display font-bold text-lg text-primary">{plan.price}</div>
                      <div className="text-xs text-muted-foreground">{plan.period}</div>
                    </div>
                    {selectedPlan === plan.id && <CheckCircle className="w-5 h-5 text-primary ml-3" />}
                  </button>
                ))}
              </div>
              <div className="bg-muted/40 rounded-2xl p-4 mb-6">
                <p className="text-xs font-semibold text-foreground mb-3">✅ Premium Includes:</p>
                {["View phone numbers & WhatsApp", "In-app chat with tutors", "Download certificates & bio", "AI-powered recommendations", "Unlimited enquiries per month", "Priority support"].map(f => (
                  <div key={f} className="flex items-center gap-2 text-xs text-muted-foreground py-1">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" /> {f}
                  </div>
                ))}
              </div>
              <Button className="w-full h-12 rounded-xl font-semibold bg-hero-gradient text-white border-0 shadow-md hover:shadow-lg hover:opacity-90">
                Subscribe Now — {plans.find(p => p.id === selectedPlan)?.price}
              </Button>
              <p className="text-center text-xs text-muted-foreground mt-3">Secured by Razorpay · Cancel anytime</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-2/5 bg-hero-gradient p-12 relative overflow-hidden">
        <div className="absolute top-20 right-10 w-48 h-48 rounded-full opacity-10 animate-float" style={{ background: "hsl(var(--accent))" }} />
        <Link to="/" className="flex items-center gap-2.5 mb-16">
           <img
              src={logo}
              alt="TutorConnect Logo"
              className="h-20 w-auto object-contain transition-transform group-hover:scale-105"
            />
          <span className="font-display text-xl font-bold text-white">TutorConnect</span>
        </Link>
        <div>
          <h2 className="font-display text-4xl font-bold text-white mb-4 leading-tight">
            {mode === "tutor" || mode === "institution" ? "Start Teaching & Earn" : "Find Your Perfect Tutor"}
          </h2>
          <p style={{ color: "hsl(210 60% 80%)" }} className="text-lg leading-relaxed mb-10">
            {mode === "tutor" || mode === "institution"
              ? "Join 50,000+ tutors earning ₹50k+/month on TutorConnect"
              : "Join 2.5 lakh+ students learning with verified tutors"}
          </p>
          {["Verified by TutorConnect", "OTP-secured authentication", "Encrypted data & privacy", "24/7 support available"].map(f => (
            <div key={f} className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="text-sm text-white/80">{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 text-sm lg:hidden">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>

          {/* Role selector (register only) */}
          {(mode === "register" || mode === "student" || mode === "tutor" || mode === "institution") && step === "phone" && (
            <div className="mb-8">
              <p className="text-sm font-medium text-muted-foreground mb-3">I am a:</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "student", label: "Student / Parent", icon: "🎒" },
                  { id: "tutor", label: "Individual Tutor", icon: "👨‍🏫" },
                  { id: "institution", label: "Coaching Center", icon: "🏫" },
                ].map(r => (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id as typeof role)}
                    className={`flex flex-col items-center gap-1 p-3 rounded-2xl border-2 transition-all text-center ${role === r.id ? "border-primary bg-secondary" : "border-border hover:border-primary/40"}`}
                  >
                    <span className="text-2xl">{r.icon}</span>
                    <span className="text-xs font-medium text-foreground leading-tight">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === "phone" && (
            <div className="animate-fade-in-up">
              <h1 className="font-display text-3xl font-bold text-foreground mb-1">
                {mode === "login" ? "Welcome back!" : "Create your account"}
              </h1>
              <p className="text-muted-foreground mb-8">
                {mode === "login" ? "Log in with your mobile number" : "Sign up with your mobile number — takes 30 seconds"}
              </p>
              <div className="mb-6">
                <Label className="text-sm font-medium text-foreground mb-2 block">Mobile Number</Label>
                <div className="flex gap-2">
                  <div className="flex items-center px-3 rounded-xl border border-border bg-muted/30 text-sm font-medium text-foreground">
                    🇮🇳 +91
                  </div>
                  <Input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="Enter 10-digit number"
                    className="flex-1 h-12 rounded-xl border-border focus:ring-primary"
                  />
                </div>
              </div>
              <Button
                className="w-full h-12 rounded-xl font-semibold bg-hero-gradient text-white border-0 shadow-md hover:shadow-lg hover:opacity-90"
                onClick={handleSendOtp}
                disabled={phone.length < 10}
              >
                <Phone className="w-4 h-4 mr-2" />
                Send OTP
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-4">
                We'll send a 6-digit OTP to verify your number. Expires in 5 minutes.
              </p>
              {mode !== "login" && (
                <p className="text-center mt-6 text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/auth?mode=login" className="text-primary font-semibold hover:underline">Log In</Link>
                </p>
              )}
              {mode === "login" && (
                <p className="text-center mt-6 text-sm text-muted-foreground">
                  New here?{" "}
                  <Link to="/auth?mode=register" className="text-primary font-semibold hover:underline">Create Account</Link>
                </p>
              )}
            </div>
          )}

          {step === "otp" && (
            <div className="animate-fade-in-up">
              <h1 className="font-display text-3xl font-bold text-foreground mb-1">Enter OTP</h1>
              <p className="text-muted-foreground mb-8">
                We sent a 6-digit code to <span className="font-semibold text-foreground">+91 {phone}</span>
              </p>
              <div className="mb-6">
                <Label className="text-sm font-medium text-foreground mb-2 block">6-Digit OTP</Label>
                <div className="relative">
                  <Input
                    type={showOtp ? "text" : "password"}
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="••••••"
                    className="h-14 rounded-xl border-border text-center text-2xl font-bold tracking-widest focus:ring-primary"
                  />
                  <button
                    onClick={() => setShowOtp(!showOtp)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showOtp ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <Button
                className="w-full h-12 rounded-xl font-semibold bg-hero-gradient text-white border-0 shadow-md hover:shadow-lg hover:opacity-90"
                onClick={handleVerifyOtp}
                disabled={otp.length < 6}
              >
                Verify & Continue
              </Button>
              <div className="text-center mt-4">
                <button onClick={() => setStep("phone")} className="text-sm text-muted-foreground hover:text-foreground">
                  ← Change number
                </button>
                <span className="mx-3 text-muted-foreground">·</span>
                <button className="text-sm text-primary hover:underline font-medium">Resend OTP</button>
              </div>
            </div>
          )}

          {step === "details" && (
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h1 className="font-display text-2xl font-bold text-foreground">Number Verified!</h1>
                  <p className="text-sm text-muted-foreground">Complete your profile to get started</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 mb-6">
                {role !== "institution" && (
                  <>
                    <div>
                      <Label className="text-sm font-medium text-foreground mb-1.5 block">First Name</Label>
                      <Input placeholder="Enter first name" className="h-11 rounded-xl border-border focus:ring-primary" />
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-foreground mb-1.5 block">Last Name</Label>
                      <Input placeholder="Enter last name" className="h-11 rounded-xl border-border focus:ring-primary" />
                    </div>
                  </>
                )}
                {role === "institution" && (
                  <div>
                    <Label className="text-sm font-medium text-foreground mb-1.5 block">Institute / Center Name</Label>
                    <Input placeholder="Enter institute name" className="h-11 rounded-xl border-border focus:ring-primary" />
                  </div>
                )}
                <div>
                  <Label className="text-sm font-medium text-foreground mb-1.5 block">Email Address</Label>
                  <Input type="email" placeholder="you@email.com" className="h-11 rounded-xl border-border focus:ring-primary" />
                </div>
              </div>
              <Link to={role === "student" ? "/student-dashboard" : "/tutor-dashboard"}>
                <Button className="w-full h-12 rounded-xl font-semibold bg-hero-gradient text-white border-0 shadow-md hover:shadow-lg hover:opacity-90">
                  Complete Registration 🎉
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
