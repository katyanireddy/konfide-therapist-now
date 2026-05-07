import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { therapists } from "@/data";
import { CheckCircle2, ChevronLeft, CreditCard, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [selectedTherapist, setSelectedTherapist] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [, setLocation] = useLocation();

  const moods = ["Anxiety", "Loneliness", "Relationships", "Work stress", "Sleep", "Other"];
  const matches = therapists.slice(0, 3);
  const times = ["4:00 PM", "5:30 PM", "7:00 PM"];

  const handleMoodSelect = (mood: string) => {
    if (selectedMoods.includes(mood)) {
      setSelectedMoods(selectedMoods.filter(m => m !== mood));
    } else {
      setSelectedMoods([...selectedMoods, mood]);
    }
  };

  const handleConfirm = () => {
    alert("Booking confirmed! In a real app, this would route to a success page.");
    setLocation("/");
  };

  return (
    <div className="pt-24 pb-20 px-4 min-h-screen bg-background">
      <div className="container mx-auto max-w-3xl">
        
        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between text-xs font-medium text-muted-foreground mb-2 px-1">
            <span className={step >= 1 ? "text-primary" : ""}>Needs</span>
            <span className={step >= 2 ? "text-primary" : ""}>Therapist</span>
            <span className={step >= 3 ? "text-primary" : ""}>Payment</span>
          </div>
          <div className="h-2 bg-primary/10 rounded-full overflow-hidden flex">
            <div className={`h-full bg-primary transition-all duration-500 ease-out ${step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'}`} />
          </div>
          
          {step > 1 && (
            <button 
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mt-6 transition-colors"
            >
              <ChevronLeft size={16} /> Back
            </button>
          )}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-10 border border-primary/10 shadow-lg min-h-[500px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="font-serif text-3xl md:text-4xl mb-2 text-foreground">What's been on your mind?</h2>
                  <p className="text-muted-foreground">Select all that apply. This helps us match you.</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {moods.map(mood => {
                    const isSelected = selectedMoods.includes(mood);
                    return (
                      <button
                        key={mood}
                        onClick={() => handleMoodSelect(mood)}
                        className={`p-4 rounded-2xl text-left font-medium transition-all duration-200 border ${
                          isSelected 
                            ? "bg-primary/10 border-primary text-primary shadow-sm" 
                            : "bg-white border-border hover:border-primary/30 hover:bg-primary/5 text-foreground"
                        }`}
                      >
                        {mood}
                      </button>
                    );
                  })}
                </div>
                
                <div className="pt-8">
                  <Button 
                    onClick={() => setStep(2)}
                    disabled={selectedMoods.length === 0}
                    className="w-full rounded-full bg-primary hover:bg-primary/90 text-white py-6 text-lg"
                  >
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="font-serif text-3xl md:text-4xl mb-2 text-foreground">Choose your therapist</h2>
                  <p className="text-muted-foreground">We found great matches based on your needs.</p>
                </div>
                
                <div className="space-y-4">
                  {matches.map(t => {
                    const isSelected = selectedTherapist === t.id;
                    return (
                      <div 
                        key={t.id}
                        className={`border rounded-2xl p-5 transition-all cursor-pointer ${
                          isSelected ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-primary/10 bg-white hover:border-primary/30"
                        }`}
                        onClick={() => setSelectedTherapist(t.id)}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-medium text-primary ${t.bg}`}>
                            {t.avatarInitials}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{t.name}</h3>
                            <p className="text-sm text-muted-foreground text-primary/80">Matched for: {selectedMoods[0] || t.specialties[0]}</p>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">₹{t.price}</div>
                          </div>
                        </div>
                        
                        {isSelected && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="mt-6 pt-4 border-t border-primary/10"
                          >
                            <p className="text-sm font-medium mb-3">Available Today</p>
                            <div className="flex gap-3">
                              {times.map(time => (
                                <button
                                  key={time}
                                  onClick={(e) => { e.stopPropagation(); setSelectedTime(time); }}
                                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                                    selectedTime === time ? "bg-primary text-white" : "bg-white border border-primary/20 text-foreground hover:bg-primary/5"
                                  }`}
                                >
                                  {time}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
                
                <div className="pt-4">
                  <Button 
                    onClick={() => setStep(3)}
                    disabled={!selectedTherapist || !selectedTime}
                    className="w-full rounded-full bg-primary hover:bg-primary/90 text-white py-6 text-lg shadow-md"
                  >
                    Confirm Slot
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="font-serif text-3xl md:text-4xl mb-2 text-foreground">Confirm & Pay</h2>
                  <p className="text-muted-foreground">Secure your session to start feeling better.</p>
                </div>
                
                <div className="bg-background rounded-2xl p-6 border border-primary/5">
                  <h3 className="font-medium text-sm text-muted-foreground mb-4 uppercase tracking-wider">Session Details</h3>
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium">Therapy Session (Video)</span>
                    <span>₹899</span>
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">Today at {selectedTime}</div>
                  
                  <div className="flex justify-between items-center text-sm mb-4">
                    <span className="text-muted-foreground">Platform fee</span>
                    <span>₹0</span>
                  </div>
                  
                  <div className="pt-4 border-t border-primary/10 flex justify-between items-center font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-primary">₹899</span>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-4">Payment Method</h3>
                  <div className="flex gap-2 p-1 bg-background rounded-lg border border-primary/10 mb-6">
                    <button 
                      onClick={() => setPaymentMethod("upi")}
                      className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${paymentMethod === "upi" ? "bg-white shadow-sm" : "text-muted-foreground"}`}
                    >
                      <Smartphone size={16} className="inline mr-2" /> UPI
                    </button>
                    <button 
                      onClick={() => setPaymentMethod("card")}
                      className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${paymentMethod === "card" ? "bg-white shadow-sm" : "text-muted-foreground"}`}
                    >
                      <CreditCard size={16} className="inline mr-2" /> Card
                    </button>
                  </div>
                  
                  {paymentMethod === "upi" && (
                    <div className="space-y-4">
                      <div className="relative">
                        <input 
                          type="text" 
                          placeholder="Enter UPI ID (e.g. name@okicici)" 
                          className="w-full border-0 border-b-2 border-primary/20 focus:border-primary bg-transparent px-2 py-3 outline-none transition-colors"
                        />
                      </div>
                      <div className="bg-[#3DAA7A]/10 text-[#3DAA7A] p-3 rounded-lg text-sm flex items-start gap-2">
                        <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                        <p>Safe and secure payment. 100% refund on cancellations up to 2 hours before.</p>
                      </div>
                    </div>
                  )}
                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                       <input type="text" placeholder="Card Number" className="w-full border-0 border-b border-primary/20 focus:border-primary bg-transparent px-2 py-2 outline-none"/>
                       <div className="flex gap-4">
                         <input type="text" placeholder="MM/YY" className="w-full border-0 border-b border-primary/20 focus:border-primary bg-transparent px-2 py-2 outline-none"/>
                         <input type="text" placeholder="CVC" className="w-full border-0 border-b border-primary/20 focus:border-primary bg-transparent px-2 py-2 outline-none"/>
                       </div>
                    </div>
                  )}
                </div>
                
                <div className="pt-4">
                  <Button 
                    onClick={handleConfirm}
                    className="w-full rounded-full bg-primary hover:bg-primary/90 text-white py-6 text-lg shadow-md"
                  >
                    Pay ₹899 & Confirm Slot
                  </Button>
                  <p className="text-center text-xs text-muted-foreground mt-4 flex items-center justify-center gap-1">
                    🔒 Secured by Razorpay
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
