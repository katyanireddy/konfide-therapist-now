import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BotanicalLeaf } from "@/components/shared/Decorations";

export default function Pricing() {
  return (
    <div className="pt-32 pb-20 px-4 min-h-screen bg-background relative overflow-hidden">
      <BotanicalLeaf className="top-40 right-[10%] opacity-30 w-64 h-64" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-6xl mb-4 text-foreground">Simple, honest pricing</h1>
          <p className="text-lg text-muted-foreground">No hidden fees. Accessible care for everyone.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {/* Plan 1 */}
          <div className="bg-white rounded-3xl p-8 border border-primary/10 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-2xl font-serif font-semibold mb-2">Single Session</h3>
            <p className="text-muted-foreground mb-6">Perfect for trying it out or occasional check-ins.</p>
            <div className="mb-8">
              <span className="text-4xl font-bold text-foreground">₹599</span>
              <span className="text-muted-foreground"> - ₹1,199 / session</span>
            </div>
            <ul className="space-y-4 mb-8">
              {["50-minute secure video/audio call", "RCI-verified therapist", "Same-day availability", "Free cancellation up to 2hrs before"].map(f => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#3DAA7A] shrink-0 mt-0.5" />
                  <span className="text-sm">{f}</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" className="w-full rounded-full py-6 text-primary border-primary/20 hover:bg-primary/5">
              Find a therapist
            </Button>
          </div>

          {/* Plan 2 */}
          <div className="bg-primary rounded-3xl p-8 border border-primary relative shadow-xl shadow-primary/20 text-white">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-2xl font-serif font-semibold mb-2">Monthly Plan</h3>
            <p className="text-white/80 mb-6">Consistent support for real progress.</p>
            <div className="mb-8">
              <span className="text-4xl font-bold">₹1,999</span>
              <span className="text-white/80"> / month</span>
            </div>
            <ul className="space-y-4 mb-8">
              {["4 therapy sessions per month", "Priority booking slots", "Unlimited text messaging", "Same RCI-verified therapist"].map(f => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#B8EAD8] shrink-0 mt-0.5" />
                  <span className="text-sm">{f}</span>
                </li>
              ))}
            </ul>
            <Button className="w-full rounded-full py-6 bg-white text-primary hover:bg-white/90">
              Start Monthly Plan
            </Button>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl text-center mb-8">Common Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-primary/10">
              <AccordionTrigger className="hover:no-underline hover:text-primary">Why is the price a range for single sessions?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Pricing varies based on the therapist's years of experience and specialization. A counselor with 3 years of experience will charge ₹599, while a clinical psychologist with 15+ years may charge ₹1,199.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-primary/10">
              <AccordionTrigger className="hover:no-underline hover:text-primary">Can I cancel my session?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Yes, you can cancel or reschedule for free up to 2 hours before your session time. Late cancellations will be charged the full session fee.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-primary/10">
              <AccordionTrigger className="hover:no-underline hover:text-primary">How does the monthly plan work?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                The monthly plan gives you 4 session credits to use within 30 days with the same therapist. It automatically renews, but you can pause or cancel anytime from your dashboard.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-primary/10">
              <AccordionTrigger className="hover:no-underline hover:text-primary">Is this covered by insurance?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Many corporate insurances in India now cover therapy. We provide detailed invoices after every session that you can submit for reimbursement.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
