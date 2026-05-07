import { Button } from "@/components/ui/button";
import { BotanicalLeaf } from "@/components/shared/Decorations";

export default function About() {
  return (
    <div className="pt-32 pb-20 px-4 min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 relative">
          <BotanicalLeaf className="-top-10 -left-10 opacity-40 w-32 h-32" />
          <h1 className="font-serif text-5xl md:text-6xl mb-6 text-foreground">Built with care, in Bangalore</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            We believe mental healthcare should feel like healthcare. Accessible, professional, and free of judgment. We built Konfide to be the front door to feeling better in India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="bg-white rounded-3xl p-8 border border-primary/10 shadow-sm flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-[#EDE8FD] text-primary flex items-center justify-center text-2xl font-serif mb-4">SG</div>
            <h3 className="font-semibold text-lg">Shruti Gupta</h3>
            <p className="text-primary text-sm mb-4">Co-founder & Clinical Lead</p>
            <p className="text-sm text-muted-foreground">Former clinical psychologist at NIMHANS. Obsessed with ethical standards in digital therapy.</p>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-primary/10 shadow-sm flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-[#F5D9C8] text-[#D48D6A] flex items-center justify-center text-2xl font-serif mb-4">AK</div>
            <h3 className="font-semibold text-lg">Aditya Kumar</h3>
            <p className="text-primary text-sm mb-4">Co-founder & Tech Lead</p>
            <p className="text-sm text-muted-foreground">Built Konfide after struggling to find a therapist during a severe burnout episode.</p>
          </div>
        </div>

        <h2 className="font-serif text-4xl text-center mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {[
            { title: "Safety First", desc: "We only work with RCI-registered or equivalently verified professionals. No life coaches masking as therapists.", color: "bg-[#B8EAD8]" },
            { title: "Radical Accessibility", desc: "No waitlists. Therapy should be available the moment you decide to seek help, not three weeks later.", color: "bg-[#EDE8FD]" },
            { title: "Zero Stigma", desc: "We use everyday language. Going to therapy should feel as normal as going to the gym.", color: "bg-[#FFF4C2]" }
          ].map(value => (
            <div key={value.title} className="bg-white p-8 rounded-3xl border border-primary/10 shadow-sm relative overflow-hidden">
              <div className={`absolute top-0 left-0 right-0 h-2 ${value.color}`} />
              <h3 className="font-serif text-2xl font-semibold mb-3 mt-2">{value.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-primary/5 rounded-3xl p-10 md:p-16 text-center border border-primary/10">
          <h2 className="font-serif text-3xl mb-4">Are you a therapist?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join our curated network of professionals. We handle the marketing, scheduling, and payments so you can focus on care.
          </p>
          <Button className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 py-6">
            Apply to join Konfide
          </Button>
        </div>
      </div>
    </div>
  );
}
