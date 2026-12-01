import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Calendar, MapPin, Clock } from "lucide-react";
import { EventItem } from "@/data/events";

interface CalendarModalProps {
  open: boolean;
  onClose: () => void;
  events: EventItem[];
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const DAY_NAMES = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

const CATEGORY_COLORS: Record<string, string> = {
  Conference: "bg-violet-500",
  "Guest Speaker": "bg-emerald-500",
  "Special Event": "bg-amber-500",
  Workshop: "bg-sky-500",
  Social: "bg-rose-500",
};
const defaultColor = "bg-primary";

function parseDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function isoDate(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function getEventsForDay(events: EventItem[], year: number, month: number, day: number) {
  const iso = isoDate(year, month, day);
  return events.filter((e) => iso >= e.startDate && iso <= e.endDate);
}

export function CalendarModal({ open, onClose, events }: CalendarModalProps) {
  const today = new Date();

  // Default to the first event's month if available, else current month
  const firstEventDate = events.length > 0 ? parseDate(events[0].startDate) : today;
  const [year, setYear] = useState(firstEventDate.getFullYear());
  const [month, setMonth] = useState(firstEventDate.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
    setSelectedDay(null);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
    setSelectedDay(null);
  };

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : i - firstDay + 1
  );
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null);

  const selectedDayEvents = selectedDay
    ? getEventsForDay(events, year, month, selectedDay)
    : [];

  // Collect all events that fall in this month for the sidebar list
  const monthEvents = events.filter((e) => {
    const start = parseDate(e.startDate);
    const end = parseDate(e.endDate);
    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 0);
    return start <= monthEnd && end >= monthStart;
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold text-slate-900">Full Event Calendar</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                aria-label="Close calendar"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
              {/* Calendar grid */}
              <div className="flex-1 p-6 overflow-y-auto">
                {/* Month nav */}
                <div className="flex items-center justify-between mb-6">
                  <button
                    onClick={prevMonth}
                    className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="w-5 h-5 text-slate-600" />
                  </button>
                  <h3 className="text-lg font-bold text-slate-900">
                    {MONTH_NAMES[month]} {year}
                  </h3>
                  <button
                    onClick={nextMonth}
                    className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                    aria-label="Next month"
                  >
                    <ChevronRight className="w-5 h-5 text-slate-600" />
                  </button>
                </div>

                {/* Day-of-week headers */}
                <div className="grid grid-cols-7 mb-2">
                  {DAY_NAMES.map((d) => (
                    <div key={d} className="text-center text-xs font-semibold text-slate-400 py-1">
                      {d}
                    </div>
                  ))}
                </div>

                {/* Day cells */}
                <div className="grid grid-cols-7 gap-1">
                  {cells.map((day, i) => {
                    if (day === null) {
                      return <div key={`empty-${i}`} />;
                    }
                    const dayEvents = getEventsForDay(events, year, month, day);
                    const isToday =
                      day === today.getDate() &&
                      month === today.getMonth() &&
                      year === today.getFullYear();
                    const isSelected = day === selectedDay;

                    return (
                      <button
                        key={day}
                        onClick={() => setSelectedDay(day === selectedDay ? null : day)}
                        className={`relative flex flex-col items-center rounded-xl p-1.5 min-h-[52px] transition-all duration-150 text-sm font-medium
                          ${isSelected ? "bg-primary text-white shadow-md" : "hover:bg-slate-50"}
                          ${isToday && !isSelected ? "ring-2 ring-primary ring-offset-1" : ""}
                          ${dayEvents.length > 0 && !isSelected ? "text-slate-900" : !isSelected ? "text-slate-400" : ""}
                        `}
                      >
                        <span className={isSelected ? "text-white" : isToday ? "text-primary font-bold" : ""}>
                          {day}
                        </span>
                        {dayEvents.length > 0 && (
                          <div className="flex gap-0.5 mt-1 flex-wrap justify-center">
                            {dayEvents.slice(0, 3).map((e) => (
                              <span
                                key={e.id}
                                className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-white/80" : (CATEGORY_COLORS[e.category] ?? defaultColor)}`}
                              />
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                  {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
                    <div key={cat} className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
                      {cat}
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar: selected day or month events */}
              <div className="md:w-72 border-t md:border-t-0 md:border-l border-slate-100 bg-slate-50 p-6 overflow-y-auto">
                {selectedDay !== null ? (
                  <>
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
                      {MONTH_NAMES[month]} {selectedDay}
                    </h4>
                    {selectedDayEvents.length === 0 ? (
                      <p className="text-sm text-slate-400 italic">No events on this day.</p>
                    ) : (
                      <div className="space-y-4">
                        {selectedDayEvents.map((e) => (
                          <EventCard key={e.id} event={e} />
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
                      {MONTH_NAMES[month]} Events
                    </h4>
                    {monthEvents.length === 0 ? (
                      <p className="text-sm text-slate-400 italic">No events this month.</p>
                    ) : (
                      <div className="space-y-4">
                        {monthEvents.map((e) => (
                          <EventCard key={e.id} event={e} />
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function EventCard({ event }: { event: EventItem }) {
  const dot = CATEGORY_COLORS[event.category] ?? defaultColor;
  return (
    <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
      <div className="flex items-start gap-2 mb-2">
        <span className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${dot}`} />
        <p className="text-sm font-bold text-slate-900 leading-snug">{event.title}</p>
      </div>
      <div className="space-y-1 text-xs text-slate-500 ml-4">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          {event.dateDisplay}
        </div>
        {event.time && (
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {event.time}
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          {event.location}
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-2 ml-4 leading-relaxed line-clamp-3">
        {event.description}
      </p>
    </div>
  );
}
