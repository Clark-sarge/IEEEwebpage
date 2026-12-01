import { motion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const PAST_EVENTS = [
  {
    id: 2,
    title: "Student Activities Conference",
    date: "March 20 – 22, 2026",
    description:
      "PCT IEEE members attended the IEEE Student Activities Conference at Rowan University, joining student branches from across the region for three days of technical presentations, workshops, competitions, and networking with fellow engineers.",
    category: "Conference",
    images: ["/conf2.jpg", "/conf3.jpg", "/conf1.jpg", "/conf4.jpg", "/conf5.jpg"],
  },
  {
    id: 1,
    title: "Boy Scout Electronics Badge Support",
    date: "February 14, 2026",
    description:
      "IEEE club members supported the annual Boy Scouts day at PCT. Students helped Boy Scouts from the region earn their electronics badges as they put together a soldering project.",
    category: "Community Outreach",
    images: ["/bscimg1.jpg", "/bscimg2.jpg"],
  },
];

function ImageCarousel({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-slate-100 aspect-[4/3]">
      {images.map((src, i) => (
        <img
          key={src}
          src={`${import.meta.env.BASE_URL}${src.slice(1)}`}
          alt={`${title} — photo ${i + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === current ? "bg-white" : "bg-white/50"
                }`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function PastEvents() {
  return (
    <section id="past-events" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Past Events</h2>
          <p className="text-lg text-slate-600">
            A look back at what we've accomplished together.
          </p>
        </motion.div>

        <div className="space-y-12">
          {PAST_EVENTS.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="grid md:grid-cols-2 gap-8 items-center bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm"
            >
              <div className="order-2 md:order-1">
                <span className="inline-block px-3 py-1 bg-blue-50 text-primary text-xs font-semibold rounded-full mb-4">
                  {event.category}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{event.title}</h3>
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{event.date}</span>
                </div>
                <p className="text-slate-600 leading-relaxed">{event.description}</p>
              </div>

              <div className="order-1 md:order-2">
                <ImageCarousel images={event.images} title={event.title} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
