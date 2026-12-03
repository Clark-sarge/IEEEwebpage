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
    id: 4,
    title: "Spring Semester Planning Meeting",
    dateDisplay: "January 12, 2027",
    startDate: "2027-01-12",
    endDate: "2027-01-12",
    time: "3:30PM-4:30PM",
    location: "BWD153",
    description: "Officer meeting to plan events for Spring 27",
    category: "Executive Meeting",
  },
];
