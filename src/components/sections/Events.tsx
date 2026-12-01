import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CalendarModal } from "@/components/CalendarModal";
import { UPCOMING_EVENTS } from "@/data/events";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Events() {
  const [calendarOpen, setCalendarOpen] = useState(false);

  return (
    <>
      <CalendarModal
        open={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        events={UPCOMING_EVENTS}
      />

      <section id="events" className="py-24 bg-slate-50 relative border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Upcoming Events</h2>
              <p className="text-lg text-slate-600">
                Join us at our weekly meetings, technical workshops, and professional networking events. All students are welcome.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Button
                variant="outline"
                className="rounded-full bg-white font-medium hover:bg-slate-100"
                onClick={() => setCalendarOpen(true)}
              >
                View Full Calendar
              </Button>
            </motion.div>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto"
          >
            {UPCOMING_EVENTS.map((event) => (
              <motion.div
                key={event.id}
                variants={item}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:border-primary/30 transition-all duration-300 group flex flex-col h-full"
              >
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-blue-50 text-primary text-xs font-semibold rounded-full mb-3">
                    {event.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-2">
                    {event.title}
                  </h3>
                </div>

                <div className="space-y-2.5 mb-6 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>{event.dateDisplay}</span>
                  </div>
                  {event.time && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>{event.time}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                  {event.description}
                </p>

                <button
                  className="mt-auto flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors group/btn"
                  onClick={() => setCalendarOpen(true)}
                >
                  View in Calendar
                  <ArrowRight className="ml-1 w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
