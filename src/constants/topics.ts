// The topics a user can choose: "I am new here, I want to know: …".
// One entry per topic (a small "layer registry"): to add a topic, add its id to
// TopicId in types/topics.ts and a line here.
import type { Topic, TopicId } from "../types/topics";

export const TOPICS: Topic[] = [
  { id: "schools", label: "Schools for kids" },
  { id: "rent", label: "Rent" },
  { id: "buses", label: "Buses" },
  { id: "ece", label: "Early childhood", more: true },
  { id: "supermarkets", label: "Supermarkets", more: true },
  { id: "parks", label: "Parks", more: true },
  { id: "gp", label: "GP clinics", more: true },
  { id: "libraries", label: "Libraries", more: true },
];

/** Selected when the app opens. */
export const DEFAULT_TOPICS: TopicId[] = ["schools", "rent"];
