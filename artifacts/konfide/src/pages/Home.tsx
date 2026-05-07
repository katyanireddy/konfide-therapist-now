import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check, ArrowRight, Star } from "lucide-react";
import { BotanicalLeaf, FloatingCircle } from "@/components/shared/Decorations";
import { therapists, reviews } from "@/data";
import { TherapistCard } from "@/components/shared/TherapistCard";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
        
        <BotanicalLeaf className="top-20 right-[10%] opacity-50 w-32 h-32 md:w-48 md:h-48" />
        <FloatingCircle className="top-40 left-[15%] w-4 h-4" />
        <FloatingCircle className="top-60 right-[25%] w-6 h-6 delay-300" />
        
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-[#3DAA7A]/20 px-4 py-1.5 rounded-full shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#3DAA7A] animate-pulse" />
              <span className="text-sm font-medium text-[#3DAA7A]">Now live in Bangalore</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-7xl leading-[1.1] text-foreground"
            >
              India's fastest path to <span className="italic text-primary">feeling better</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Connect with a verified therapist the same day. No waitlists, no weeks of delay.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link href="/find-therapist">
                <Button size="lg" className="w-full sm:w-auto rounded-full bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg shadow-lg shadow-primary/25">
                  Find my therapist
                </Button>
              </Link>
              <Link href="/#how-it-works">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full border-primary/20 hover:bg-primary/5 px-8 py-6 text-lg">
                  See how it works
                </Button>
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-8 text-sm text-muted-foreground font-medium"
            >
              <span className="flex items-center gap-1"><Check size={16} className="text-[#3DAA7A]"/> verified therapists</span>
              <span className="flex items-center gap-1"><Check size={16} className="text-[#3DAA7A]"/> from ₹599</span>
              <span className="flex items-center gap-1"><Check size={16} className="text-[#3DAA7A]"/> same-day</span>
              <span className="flex items-center gap-1"><Check size={16} className="text-[#3DAA7A]"/> 100% confidential</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="px-4 pb-20 relative z-10 -mt-10">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-2xl border border-primary/10 shadow-lg shadow-primary/5 p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-primary/10">
            <div>
              <div className="font-serif text-4xl text-primary mb-2">2,400+</div>
              <div className="text-sm font-medium text-muted-foreground">Sessions completed</div>
            </div>
            <div className="pt-8 md:pt-0">
              <div className="font-serif text-4xl text-primary mb-2">Same day</div>
              <div className="text-sm font-medium text-muted-foreground">Average wait time</div>
            </div>
            <div className="pt-8 md:pt-0">
              <div className="font-serif text-4xl text-primary mb-2">97%</div>
              <div className="text-sm font-medium text-muted-foreground">Client satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4 bg-white relative">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <span className="text-[11px] font-bold tracking-[0.2em] text-primary/70 uppercase">How It Works</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 text-foreground">From feeling lost to feeling heard — today</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-primary/20 z-0" />
            
            {[
              { num: 1, title: "Share how you feel", desc: "Take a 1-minute quiz about what's on your mind.", color: "bg-primary/20 text-primary" },
              { num: 2, title: "Get matched", desc: "We find the right verified therapist for your specific needs.", color: "bg-[#F5D9C8] text-[#D48D6A]" },
              { num: 3, title: "Book a slot", desc: "Choose a time that works for you. Most clients find slots for today.", color: "bg-[#B8EAD8] text-[#3DAA7A]" },
              { num: 4, title: "Start feeling better", desc: "Join your secure video, audio, or chat session.", color: "bg-[#FFF4C2] text-[#D4B31A]" }
            ].map((step, i) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className={`w-24 h-24 rounded-full ${step.color} flex items-center justify-center font-serif text-3xl mb-6 shadow-sm`}>
                  {step.num}
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Therapist Preview */}
      <section className="py-24 px-4 bg-background">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] text-primary/70 uppercase">Our Therapists</span>
              <h2 className="font-serif text-4xl md:text-5xl mt-4 text-foreground">Verified. Experienced.<br />Available today.</h2>
            </div>
            <Link href="/find-therapist">
              <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-transparent px-0 flex items-center gap-2 group">
                See all therapists <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {["All", "Anxiety", "Relationships", "Trauma", "Career Stress", "Sleep", "Self-esteem"].map((filter, i) => (
              <button 
                key={filter}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? 'bg-primary text-white shadow-md shadow-primary/20' : 'bg-white text-muted-foreground border border-primary/10 hover:border-primary/30'}`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {therapists.slice(0, 3).map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <TherapistCard therapist={t} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Konfide */}
      <section className="py-24 px-4 bg-primary/5">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl mb-6">Therapy that works on your terms.</h2>
              <p className="text-lg text-muted-foreground mb-8">We built Konfide because finding a therapist in India shouldn't be as stressful as the reasons you need one.</p>
              
              <div className="space-y-6">
                {[
                  { title: "Same-day sessions", desc: "Don't wait weeks when you need help today." },
                  { title: "RCI-verified professionals", desc: "Every therapist is strictly vetted for credentials and empathy." },
                  { title: "100% confidential", desc: "Your sessions are secure and your data is never shared." },
                  { title: "Regional languages", desc: "Express yourself in the language you think in." }
                ].map(feature => (
                  <div key={feature.title} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0 text-primary border border-primary/10 mt-1">
                      <Check size={16} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{feature.title}</h4>
                      <p className="text-muted-foreground text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <BotanicalLeaf className="-top-12 -left-12 w-32 h-32 rotate-45 opacity-50" />
              <div className="aspect-[4/5] bg-white rounded-3xl p-8 border border-primary/10 shadow-xl relative z-10 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"/><path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M16 14c-1.5 2-4.5 2-6 0"/></svg>
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-2">Safe Space</h3>
                <p className="text-muted-foreground text-sm">A non-judgmental environment to process your thoughts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-white relative overflow-hidden">
        <BotanicalLeaf className="top-10 left-10 w-48 h-48 opacity-20 -rotate-12" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Real people. Real results.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background p-8 rounded-2xl border border-primary/5"
              >
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} className="fill-current" />)}
                </div>
                <p className="text-lg mb-8 leading-relaxed">"{review.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-medium text-sm">
                    {review.name}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{review.name}</div>
                    <div className="text-xs text-muted-foreground">{review.city}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Strip */}
      <section className="bg-[#3A2570] py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">Mental wellness for your entire team</h2>
          <Link href="/for-corporates">
            <Button variant="outline" className="rounded-full border-white/30 text-white hover:bg-white hover:text-[#3A2570] px-8">
              Talk to us
            </Button>
          </Link>
        </div>
      </section>

      {/* Email CTA */}
      <section className="py-24 px-4 bg-background">
        <div className="container mx-auto max-w-3xl">
          <div className="bg-white rounded-3xl p-10 md:p-16 border border-primary/10 shadow-xl text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#B8EAD8] via-[#C8B8F5] to-[#F5D9C8]" />
            <h2 className="font-serif text-4xl md:text-5xl mb-4">Ready to feel better, today?</h2>
            <p className="text-muted-foreground mb-8">Join thousands of Indians prioritizing their mental health.</p>
            
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onSubmit={e => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:ring-0 px-2 py-3 text-foreground placeholder:text-muted-foreground outline-none transition-colors"
              />
              <Button className="rounded-full bg-primary hover:bg-primary/90 text-white px-8">
                Get started
              </Button>
            </form>
            <p className="text-xs text-muted-foreground mt-4">No spam. Cancel anytime.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
