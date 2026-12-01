import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export function JoinUs() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast({
        title: "Application Received!",
        description: "Welcome to PCT IEEE. We'll be in touch soon with next steps.",
        variant: "default",
      });
      
      // Reset after a few seconds
      setTimeout(() => setIsSuccess(false), 5000);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="join" className="py-24 relative overflow-hidden">
      {/* Background with deep navy and gradients */}
      <div className="absolute inset-0 bg-slate-950"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,var(--color-primary)_0%,transparent_40%)] opacity-30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-sm font-semibold mb-6 border border-white/20">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                Membership is free
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
                Accelerate Your Engineering Journey.
              </h2>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Join PCT IEEE today to connect with fellow students, build your technical portfolio, and expand your professional network before graduation. 
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                    <span className="font-bold text-xl text-primary-foreground">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Fill out the form</h4>
                    <p className="text-slate-400">Tell us a bit about yourself and your major.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                    <span className="font-bold text-xl text-primary-foreground">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Join our Discord</h4>
                    <p className="text-slate-400">Get access to announcements, resources, and community chats.{" "}
                      <a
                        href="https://discord.gg/q3Z8Wc7q"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline underline-offset-2 hover:text-white transition-colors font-medium"
                      >
                        Join here →
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                    <span className="font-bold text-xl text-primary-foreground">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Attend a meeting</h4>
                    <p className="text-slate-400">Come to our next general body meeting or workshop.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-xl"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Membership Application</h3>
                <p className="text-slate-500 text-sm">Takes less than 2 minutes to complete.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-slate-700">First Name</Label>
                    <Input id="firstName" required placeholder="Alex" className="bg-slate-50 border-slate-200 focus-visible:ring-primary" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-slate-700">Last Name</Label>
                    <Input id="lastName" required placeholder="Johnson" className="bg-slate-50 border-slate-200 focus-visible:ring-primary" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700">Student Email</Label>
                  <Input id="email" type="email" required placeholder="student@pct.edu" className="bg-slate-50 border-slate-200 focus-visible:ring-primary" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="major" className="text-slate-700">Major</Label>
                  <Select required>
                    <SelectTrigger className="bg-slate-50 border-slate-200 focus:ring-primary">
                      <SelectValue placeholder="Select your major" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ee">Electrical Engineering</SelectItem>
                      <SelectItem value="se">Software Engineering</SelectItem>
                      <SelectItem value="it">Information Technology</SelectItem>
                      <SelectItem value="me">Mechanical Engineering</SelectItem>
                      <SelectItem value="auto">Automation & Robotics</SelectItem>
                      <SelectItem value="other">Other / Not Listed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year" className="text-slate-700">Graduation Year</Label>
                  <Select required>
                    <SelectTrigger className="bg-slate-50 border-slate-200 focus:ring-primary">
                      <SelectValue placeholder="Select graduation year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2026">2026</SelectItem>
                      <SelectItem value="2027">2027</SelectItem>
                      <SelectItem value="2028+">2028+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting || isSuccess}
                  className={`w-full py-6 text-lg font-semibold rounded-xl transition-all duration-300 mt-4 ${
                    isSuccess 
                      ? "bg-green-500 hover:bg-green-600 text-white" 
                      : "bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5"
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </span>
                  ) : isSuccess ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Application Submitted!
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Submit Application
                      <Send className="w-4 h-4 ml-1" />
                    </span>
                  )}
                </Button>
              </form>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
