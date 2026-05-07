import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Star, CheckCircle2 } from "lucide-react";

interface TherapistCardProps {
  therapist: any;
}

export function TherapistCard({ therapist }: TherapistCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white rounded-[20px] p-6 border border-primary/10 shadow-[0_4px_20px_rgba(123,94,167,0.05)] hover:shadow-[0_8px_30px_rgba(123,94,167,0.12)] transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-medium text-primary ${therapist.bg}`}>
            {therapist.avatarInitials}
          </div>
          <div>
            <h3 className="font-serif text-xl font-semibold text-foreground">{therapist.name}</h3>
            <p className="text-sm text-muted-foreground">{therapist.designation} · {therapist.years} yrs exp</p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full text-xs font-medium text-yellow-700">
          <Star size={12} className="fill-current" />
          {therapist.rating}
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex flex-wrap gap-2">
          {therapist.specialties.map((spec: string) => (
            <span key={spec} className="px-3 py-1 bg-primary/5 text-primary text-xs rounded-full border border-primary/10">
              {spec}
            </span>
          ))}
        </div>
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          <span className="font-medium text-foreground">Speaks:</span> {therapist.languages.join(", ")}
        </p>
      </div>

      <div className="pt-4 border-t border-primary/10 flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold text-foreground">₹{therapist.price}</div>
          <p className="text-xs text-muted-foreground">per session</p>
        </div>
        
        {therapist.availableToday ? (
          <div className="flex items-center gap-1 text-xs font-medium text-[#3DAA7A]">
            <CheckCircle2 size={14} />
            Available today
          </div>
        ) : (
          <div className="text-xs text-muted-foreground">
            Next slot tomorrow
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <Link href={`/therapist/${therapist.id}`} className="flex-1">
          <Button variant="outline" className="w-full rounded-full border-primary/20 text-primary hover:bg-primary/5 hover:text-primary">
            View Profile
          </Button>
        </Link>
        <Link href="/booking" className="flex-1">
          <Button className="w-full rounded-full bg-primary hover:bg-primary/90 text-white shadow-md">
            Book now
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
