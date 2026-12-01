export interface EventItem {
  id: number;
  title: string;
  dateDisplay: string;
  startDate: string;
  endDate: string;
  time: string;
  location: string;
  description: string;
  category: string;
}

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 2,
    title: "Guest Speaker: Eli Hughes",
    dateDisplay: "March 31, 2026",
    startDate: "2026-03-31",
    endDate: "2026-03-31",
    time: "",
    location: "TBD",
    description:
      "Eli Hughes, founder of Wavenumber LLC, joins us to speak about real-world embedded systems projects and his experience in the industry.",
    category: "Guest Speaker",
  },
  {
    id: 3,
    title: "Robotics Week",
    dateDisplay: "April 6 – 11, 2026",
    startDate: "2026-04-06",
    endDate: "2026-04-11",
    time: "",
    location: "TBD",
    description:
      "A week-long celebration of robotics featuring hands-on demos, competitions, and workshops open to all students.",
    category: "Special Event",
  },
];
