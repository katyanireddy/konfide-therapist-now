import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function ForCorporates() {
  return (
    <div className="pt-32 pb-20 px-4 min-h-screen bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-20">
          <h1 className="font-serif text-5xl md:text-6xl mb-6 text-foreground max-w-3xl mx-auto leading-tight">
            Mental wellness for your entire team
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Reduce burnout, improve retention, and offer a benefit your employees actually want to use.
          </p>
          <Button className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg shadow-lg">
            Request a Demo
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="font-serif text-4xl mb-6">Why partner with Konfide?</h2>
            <div className="space-y-6">
              {[
                { title: "Complete Anonymity", desc: "HR only sees aggregated, anonymized usage data. Employees feel safe to use the service." },
                { title: "Pay per use, not per seat", desc: "Don't pay for employees who don't use it. We bill based on actual sessions completed." },
                { title: "Dedicated Success Manager", desc: "We run mental health workshops and onboarding sessions for your team." },
                { title: "Family Coverage", desc: "Extend the benefit to employee dependents at no extra platform cost." }
              ].map(benefit => (
                <div key={benefit.title} className="flex gap-4">
                  <CheckCircle2 className="text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#3A2570] rounded-3xl p-8 md:p-10 text-white relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <h3 className="font-serif text-3xl mb-8 relative z-10">Get a custom plan</h3>
            
            <form className="space-y-4 relative z-10" onSubmit={e => e.preventDefault()}>
              <div>
                <label className="text-sm font-medium text-white/80 block mb-1.5">Company Name</label>
                <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-white/50" />
              </div>
              <div>
                <label className="text-sm font-medium text-white/80 block mb-1.5">Work Email</label>
                <input type="email" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-white/50" />
              </div>
              <div>
                <label className="text-sm font-medium text-white/80 block mb-1.5">Team Size</label>
                <select className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:border-white/50 appearance-none">
                  <option className="text-black">10 - 50</option>
                  <option className="text-black">51 - 200</option>
                  <option className="text-black">201 - 1000</option>
                  <option className="text-black">1000+</option>
                </select>
              </div>
              <Button className="w-full bg-white text-[#3A2570] hover:bg-white/90 rounded-full py-6 mt-4">
                Submit Request
              </Button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
