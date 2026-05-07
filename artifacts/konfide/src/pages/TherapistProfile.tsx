import { useParams, Link } from "wouter";
import { therapists, reviews } from "@/data";
import { Button } from "@/components/ui/button";
import { Star, Video, Phone, MessageCircle, Calendar as CalendarIcon, CheckCircle2 } from "lucide-react";

export default function TherapistProfile() {
  const { id } = useParams();
  const therapist = therapists.find(t => t.id === id) || therapists[0];

  return (
    <div className="pt-24 pb-20 px-4 min-h-screen bg-background">
      <div className="container mx-auto max-w-5xl">
        
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-primary/10 shadow-sm mb-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className={`w-32 h-32 rounded-2xl flex-shrink-0 flex items-center justify-center text-4xl font-medium text-primary ${therapist.bg} shadow-inner`}>
            {therapist.avatarInitials}
          </div>
          
          <div className="flex-1 relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground">{therapist.name}</h1>
                <p className="text-lg text-muted-foreground mt-1">{therapist.designation} · {therapist.years} years experience</p>
              </div>
              <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1.5 rounded-full text-sm font-medium text-yellow-700 self-start">
                <Star size={16} className="fill-current" />
                {therapist.rating} (124 reviews)
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-6">
              {therapist.specialties.map((spec: string) => (
                <span key={spec} className="px-4 py-1.5 bg-white border border-primary/20 text-primary text-sm rounded-full">
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            <section className="bg-white rounded-2xl p-8 border border-primary/10 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold mb-4">About</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Hi, I'm {therapist.name}. I believe that therapy should be a warm, collaborative space where you feel truly heard. With {therapist.years} years of experience, I specialize in helping young professionals navigate the complexities of modern life, career stress, and relationship dynamics.</p>
                <p>My approach is rooted in compassion and evidence-based practices. I don't use heavy clinical jargon—instead, we'll have real conversations to untangle what's on your mind and build practical tools for everyday life.</p>
              </div>
              
              <div className="mt-8 pt-8 border-t border-primary/10">
                <h3 className="font-medium mb-4">Therapy Approach</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-primary/5 rounded text-sm text-primary">Cognitive Behavioral Therapy (CBT)</span>
                  <span className="px-3 py-1 bg-primary/5 rounded text-sm text-primary">Mindfulness</span>
                  <span className="px-3 py-1 bg-primary/5 rounded text-sm text-primary">Client-Centered</span>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-primary/10">
                <h3 className="font-medium mb-4">Languages</h3>
                <p className="text-muted-foreground">{therapist.languages.join(", ")}</p>
              </div>
            </section>

            <section className="bg-white rounded-2xl p-8 border border-primary/10 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold mb-6">Client Reviews</h2>
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="pb-6 border-b border-primary/5 last:border-0 last:pb-0">
                    <div className="flex items-center gap-1 text-yellow-400 mb-2">
                      {[...Array(5)].map((_, j) => <Star key={j} size={14} className="fill-current" />)}
                    </div>
                    <p className="text-foreground mb-3">"{review.quote}"</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{review.name}</span>
                      <span>Verified Client</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky Sidebar */}
          <div className="relative">
            <div className="bg-white rounded-2xl p-6 border border-primary/10 shadow-[0_8px_30px_rgba(123,94,167,0.08)] sticky top-24">
              <h3 className="font-serif text-xl font-semibold mb-6">Book a Session</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-muted-foreground block mb-3">Session Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="flex flex-col items-center gap-2 p-3 rounded-xl border border-primary bg-primary/5 text-primary">
                      <Video size={20} />
                      <span className="text-xs font-medium">Video</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 p-3 rounded-xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-colors">
                      <Phone size={20} />
                      <span className="text-xs font-medium">Audio</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 p-3 rounded-xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-colors">
                      <MessageCircle size={20} />
                      <span className="text-xs font-medium">Chat</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground block mb-3 flex items-center justify-between">
                    <span>Select Time</span>
                    {therapist.availableToday && <span className="text-xs font-medium text-[#3DAA7A] flex items-center gap-1"><CheckCircle2 size={12}/> Today</span>}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="py-2.5 px-4 text-sm font-medium rounded-lg bg-primary text-white text-center">
                      4:00 PM
                    </button>
                    <button className="py-2.5 px-4 text-sm font-medium rounded-lg border border-border hover:border-primary/50 text-center">
                      5:30 PM
                    </button>
                    <button className="py-2.5 px-4 text-sm font-medium rounded-lg border border-border hover:border-primary/50 text-center">
                      7:00 PM
                    </button>
                    <button className="py-2.5 px-4 text-sm text-primary flex items-center justify-center gap-1 rounded-lg border border-dashed border-primary/30 hover:bg-primary/5 text-center">
                      <CalendarIcon size={14} /> More
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-primary/10">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <div className="text-2xl font-bold text-foreground">₹{therapist.price}</div>
                      <div className="text-xs text-muted-foreground">50-minute session</div>
                    </div>
                  </div>
                  <Link href="/booking">
                    <Button className="w-full rounded-full bg-primary hover:bg-primary/90 text-white py-6 text-lg shadow-md shadow-primary/20">
                      Continue to Book
                    </Button>
                  </Link>
                  <p className="text-xs text-center text-muted-foreground mt-4">You won't be charged yet</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
