import { useState } from "react";
import { therapists } from "@/data";
import { TherapistCard } from "@/components/shared/TherapistCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Filter, SlidersHorizontal } from "lucide-react";

export default function FindTherapist() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([2999]);

  return (
    <div className="pt-24 pb-20 px-4 min-h-screen bg-background">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl text-foreground">Find your perfect match</h1>
          <p className="text-muted-foreground mt-2">Filter by specialty, language, or price to find the right therapist for you.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Toggle */}
          <Button 
            variant="outline" 
            className="lg:hidden w-full flex items-center justify-center gap-2 rounded-full"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          >
            <Filter size={16} /> Filters
          </Button>

          {/* Sidebar */}
          <aside className={`w-full lg:w-64 flex-shrink-0 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl p-6 border border-primary/10 shadow-sm space-y-8 sticky top-24">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold flex items-center gap-2">
                  <SlidersHorizontal size={18} className="text-primary"/> Filters
                </h3>
                <button className="text-xs text-primary hover:underline">Reset</button>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-medium text-muted-foreground">Specialty</h4>
                <div className="space-y-2.5">
                  {["Anxiety", "Depression", "Relationships", "Trauma", "Career", "Sleep", "Self-esteem"].map(item => (
                    <div key={item} className="flex items-center space-x-2">
                      <Checkbox id={`spec-${item}`} className="border-primary/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                      <Label htmlFor={`spec-${item}`} className="text-sm font-normal cursor-pointer">{item}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-medium text-muted-foreground">Language</h4>
                <div className="space-y-2.5">
                  {["English", "Hindi", "Kannada", "Tamil", "Telugu"].map(item => (
                    <div key={item} className="flex items-center space-x-2">
                      <Checkbox id={`lang-${item}`} className="border-primary/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                      <Label htmlFor={`lang-${item}`} className="text-sm font-normal cursor-pointer">{item}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-medium text-muted-foreground">Max Price</h4>
                  <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded">₹{priceRange[0]}</span>
                </div>
                <Slider
                  defaultValue={[2999]}
                  max={2999}
                  min={499}
                  step={100}
                  onValueChange={setPriceRange}
                  className="py-4"
                />
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-medium text-muted-foreground">Availability</h4>
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="avail-today" defaultChecked className="border-primary/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                    <Label htmlFor="avail-today" className="text-sm font-normal cursor-pointer">Available Today</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="avail-week" className="border-primary/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                    <Label htmlFor="avail-week" className="text-sm font-normal cursor-pointer">This Week</Label>
                  </div>
                </div>
              </div>

              <Button className="w-full rounded-full bg-primary hover:bg-primary/90 text-white">
                Apply Filters
              </Button>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {therapists.map(t => (
                <TherapistCard key={t.id} therapist={t} />
              ))}
            </div>
            
            <div className="mt-12 flex justify-center">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" disabled className="rounded-full w-10 h-10 border-primary/20">&lt;</Button>
                <Button variant="outline" className="bg-primary text-white hover:bg-primary hover:text-white rounded-full w-10 h-10 p-0 border-primary">1</Button>
                <Button variant="outline" className="rounded-full w-10 h-10 p-0 border-primary/20 hover:bg-primary/5">2</Button>
                <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-primary/20 hover:bg-primary/5">&gt;</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
