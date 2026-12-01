import { motion } from "framer-motion";

const OFFICERS = [
  {
    role: "Chair",
    name: "Jacob Schott",
    initials: "JS",
    color: "bg-blue-100 text-blue-700"
  },
  {
    role: "Vice Chair",
    name: "Alex Snyder",
    initials: "AS",
    color: "bg-indigo-100 text-indigo-700"
  },
  {
    role: "Secretary",
    name: "Jack Reed",
    initials: "JR",
    color: "bg-sky-100 text-sky-700"
  },
  {
    role: "Treasurer",
    name: "Henry Sidlow",
    initials: "HS",
    color: "bg-cyan-100 text-cyan-700"
  }
];

export function Officers() {
  return (
    <section id="officers" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Meet the Executive Board</h2>
            <p className="text-lg text-slate-600">
              The student leaders dedicated to making PCT IEEE an incredible experience for all engineering students.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {OFFICERS.map((officer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`bg-white rounded-3xl p-8 border border-slate-100 shadow-lg shadow-slate-200/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center relative overflow-hidden group ${
                index === OFFICERS.length - 1 && OFFICERS.length % 3 !== 0 
                  ? "md:col-span-2 lg:col-span-1 lg:col-start-2" 
                  : ""
              }`}
            >
              {/* Decorative background shape */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
              
              <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center text-2xl font-bold font-display shadow-inner mb-6 ${officer.color}`}>
                {officer.initials}
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-1">{officer.name}</h3>
              <p className="text-primary font-semibold text-sm uppercase tracking-wider">{officer.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
