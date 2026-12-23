// Types for the topics a user can choose ("I am new here, I want to know: …").
// The list itself is in constants/topics.ts.

export type TopicId =
  | "schools"
  | "rent"
  | "buses"
  | "ece"
  | "supermarkets"
  | "parks"
  | "gp"
  | "libraries";

export type Topic = {
  id: TopicId;
  label: string;
  /** true = hidden behind the "More" button */
  more?: boolean;
};
