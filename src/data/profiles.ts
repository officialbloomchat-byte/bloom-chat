export interface DiscoveryProfile {
  id: string;
  name: string;
  age: number;
  city: string;
  role: string;
  verified: boolean;
  intent: string;
  promptQuestion: string;
  promptAnswer: string;
  interests: string[];
  accentGradient: string;
  initials: string;
  sampleReply: string;
}

export const discoveryProfiles: DiscoveryProfile[] = [
  {
    id: "anika-26",
    name: "Anika",
    age: 26,
    city: "Mumbai",
    role: "Product Designer",
    verified: true,
    intent: "Long-term connection",
    promptQuestion: "A Sunday well spent looks like...",
    promptAnswer:
      "Slow pour-over coffee, browsing indie bookstores in Bandra, and sunset walks by the promenade.",
    interests: ["Design", "Filter Coffee", "Indie Cinema", "Coastal Drives"],
    accentGradient: "from-[#942449] via-[#731835] to-[#4A0E22]",
    initials: "A",
    sampleReply:
      "Love that! Have you checked out the new roastery near Carter Road yet? Would be fun to swap book recs over coffee.",
  },
  {
    id: "karan-28",
    name: "Karan",
    age: 28,
    city: "Bengaluru",
    role: "Sound Engineer",
    verified: true,
    intent: "Meaningful connection",
    promptQuestion: "The quickest way to make me smile...",
    promptAnswer:
      "Sending me an underrated late-night playlist or debating the best street dosa spot in town.",
    interests: ["Vinyl", "Acoustic Sets", "Badminton", "Street Food"],
    accentGradient: "from-[#A82B52] via-[#7A1C3A] to-[#4D1024]",
    initials: "K",
    sampleReply:
      "Okay, now I have to know your top dosa spot! Drop a track you've had on repeat this week.",
  },
  {
    id: "niharika-25",
    name: "Niharika",
    age: 25,
    city: "New Delhi",
    role: "Editorial Photographer",
    verified: true,
    intent: "Serious relationship",
    promptQuestion: "Two truths and a vibe...",
    promptAnswer:
      "I still shoot on 35mm film, make a ridiculously good Kashmiri kahwa, and never skip golden hour.",
    interests: ["35mm Film", "Art Galleries", "Chai", "Mountain Trails"],
    accentGradient: "from-[#8E2143] via-[#63152E] to-[#3D0C1C]",
    initials: "N",
    sampleReply:
      "Golden hour + warm kahwa is an unbeatable combo! Where was your favorite recent photo walk?",
  },
];
