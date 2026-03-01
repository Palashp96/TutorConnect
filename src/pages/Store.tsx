import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShoppingCart, Star, Filter, X, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type Product = {
  id: string;
  title: string;
  author: string;
  type: "PDF Notes" | "Video Course" | "Mock Tests" | "Book";
  subject: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  emoji: string;
  badge?: string;
};

const products: Product[] = [
  { id: "1", title: "IIT-JEE Maths Formula Book 2025", author: "Priya Sharma", type: "PDF Notes", subject: "Mathematics", price: 299, originalPrice: 499, rating: 4.9, reviews: 1240, emoji: "📐", badge: "Bestseller" },
  { id: "2", title: "NEET Biology Complete Notes", author: "Rahul Verma", type: "PDF Notes", subject: "Biology", price: 399, originalPrice: 699, rating: 4.8, reviews: 980, emoji: "🧬", badge: "Top Rated" },
  { id: "3", title: "Class 12 Physics Video Course", author: "Meera Nair", type: "Video Course", subject: "Physics", price: 1299, originalPrice: 2499, rating: 4.7, reviews: 654, emoji: "⚛️" },
  { id: "4", title: "JEE Advanced 20 Mock Tests Bundle", author: "Aditya Kumar", type: "Mock Tests", subject: "JEE", price: 799, originalPrice: 1199, rating: 4.8, reviews: 820, emoji: "📝", badge: "New" },
  { id: "5", title: "Python for Beginners — Full Course", author: "TechTutor", type: "Video Course", subject: "CS", price: 999, originalPrice: 1999, rating: 4.6, reviews: 432, emoji: "🐍" },
  { id: "6", title: "Economics Class 12 Quick Revision", author: "Lakshmi Iyer", type: "PDF Notes", subject: "Economics", price: 199, originalPrice: 349, rating: 4.5, reviews: 315, emoji: "📊" },
];

const typeFilters = ["All", "PDF Notes", "Video Course", "Mock Tests", "Book"];

export default function Store() {
  const [cart, setCart] = useState<string[]>([]);
  const [filter, setFilter] = useState("All");
  const [orderDone, setOrderDone] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const filtered = filter === "All" ? products : products.filter(p => p.type === filter);
  const cartItems = products.filter(p => cart.includes(p.id));
  const total = cartItems.reduce((sum, p) => sum + p.price, 0);

  const toggleCart = (id: string) => {
    setCart(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div className="bg-hero-gradient py-12">
        <div className="section-container flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">Study Materials Store</h1>
            <p style={{ color: "hsl(210 60% 80%)" }}>Premium notes, videos & mock tests by top tutors</p>
          </div>
          <button onClick={() => setShowCart(true)} className="relative flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm transition-all"
            style={{ background: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
            <ShoppingCart className="w-5 h-5" />
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="section-container py-10">
        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {typeFilters.map(t => (
            <button key={t} onClick={() => setFilter(t)} className={`filter-pill ${filter === t ? "active" : ""}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(p => (
            <div key={p.id} className="tutor-card overflow-hidden">
              {p.badge && (
                <div className="px-4 py-1.5 text-xs font-bold text-center"
                  style={{ background: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
                  {p.badge}
                </div>
              )}
              <div className="p-5">
                <div className="text-4xl mb-3">{p.emoji}</div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{p.type}</span>
                  <span className="text-xs text-muted-foreground">{p.subject}</span>
                </div>
                <h3 className="font-display font-bold text-foreground mb-1 leading-snug">{p.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">by {p.author}</p>
                <div className="flex items-center gap-1 mb-4">
                  {Array(5).fill(0).map((_, j) => (
                    <Star key={j} className={`w-3.5 h-3.5 ${j < Math.floor(p.rating) ? "fill-accent text-accent" : "fill-muted text-muted-foreground"}`} />
                  ))}
                  <span className="text-xs font-bold text-accent">{p.rating}</span>
                  <span className="text-xs text-muted-foreground">({p.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-display font-bold text-xl text-primary">₹{p.price}</span>
                    <span className="text-sm text-muted-foreground line-through ml-2">₹{p.originalPrice}</span>
                    <span className="text-xs font-semibold text-green-600 ml-1">
                      {Math.round((1 - p.price / p.originalPrice) * 100)}% off
                    </span>
                  </div>
                </div>
                <Button
                  className={`w-full mt-4 rounded-xl font-semibold ${cart.includes(p.id) ? "bg-secondary text-secondary-foreground border border-primary" : "bg-hero-gradient text-white border-0 hover:opacity-90"}`}
                  onClick={() => toggleCart(p.id)}
                >
                  {cart.includes(p.id) ? <><CheckCircle className="w-4 h-4 mr-2 text-primary" />Added to Cart</> : "Add to Cart"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-foreground/50 backdrop-blur-sm" onClick={() => setShowCart(false)} />
          <div className="relative w-full max-w-sm bg-card flex flex-col shadow-lg animate-slide-in-right">
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="font-display font-bold text-lg text-foreground">Your Cart ({cart.length})</h2>
              <button onClick={() => setShowCart(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center py-16">
                  <span className="text-5xl mb-4 block">🛒</span>
                  <p className="text-muted-foreground">Your cart is empty</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {cartItems.map(p => (
                    <div key={p.id} className="flex gap-3 p-3 rounded-xl bg-muted/40">
                      <span className="text-2xl">{p.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground leading-snug truncate">{p.title}</p>
                        <p className="text-xs text-muted-foreground">{p.type}</p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <p className="font-bold text-primary text-sm">₹{p.price}</p>
                        <button onClick={() => toggleCart(p.id)} className="text-xs text-red-400 hover:text-red-500 mt-1">Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && !orderDone && (
              <div className="p-6 border-t border-border">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-foreground">Total:</span>
                  <span className="font-display font-bold text-2xl text-primary">₹{total}</span>
                </div>
                <Button className="w-full h-12 rounded-xl bg-hero-gradient text-white border-0 hover:opacity-90 font-semibold"
                  onClick={() => setOrderDone(true)}>
                  Checkout <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
            {orderDone && (
              <div className="p-6 border-t border-border text-center">
                <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
                <p className="font-display font-bold text-foreground mb-1">Order Placed! 🎉</p>
                <p className="text-sm text-muted-foreground">Download links sent to your mobile</p>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
