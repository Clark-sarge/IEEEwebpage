import { motion } from "framer-motion";
import { Users, Lightbulb, Trophy } from "lucide-react";

export function About() {
  const features = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Networking",
      description: "Connect with fellow engineering students, alumni, and industry professionals to build lasting relationships."
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-primary" />,
      title: "Workshops",
      description: "Participate in hands-on technical workshops covering PCB design, microcontrollers, software, and more."
    },
    {
      icon: <Trophy className="w-6 h-6 text-primary" />,
      title: "Competitions",
      description: "Apply your skills in local and regional engineering challenges and hackathons to stand out."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                About PCT IEEE
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
                Empowering the next generation of engineers.
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                We are Pennsylvania College of Technology's student chapter of IEEE, the world's largest technical professional organization dedicated to advancing technology for the benefit of humanity. 
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mt-4">
                Our mission is to foster technical innovation, professional growth, and collaboration among students. We host workshops, networking events, and technical competitions to help you bridge the gap between classroom theory and industry practice.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              {features.slice(0, 2).map((feature, idx) => (
                <div key={idx} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                  <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm mb-4 border border-slate-100">
                    {feature.icon}
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{feature.title}</h4>
                  <p className="text-slate-600 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl transform rotate-3 scale-105 -z-10" />
            <div className="bg-slate-900 rounded-3xl p-8 relative overflow-hidden shadow-2xl">
              {/* decorative circuit-like pattern */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-bold text-white mb-6">Why Join Us?</h3>
                <ul className="space-y-6">
                  {[
                    "Access to IEEE's global professional network and resources",
                    "Hands-on experience with industry-standard tools",
                    "Leadership opportunities and resume building",
                    "Exclusive industry guest speaker sessions",
                    "Funding support for student projects"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="mt-1 bg-primary/20 rounded-full p-1 border border-primary/30">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <span className="text-slate-300 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
