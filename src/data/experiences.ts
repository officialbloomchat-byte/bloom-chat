export interface Experience {
  path: string;
  label: string;
  title: string;
  heading: string;
  description: string;
  intro: string;
  sections: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
}

export const experiences: Experience[] = [
  {
    path: "/random-stranger-chat",
    label: "Random stranger chat",
    title: "Random Stranger Chat & Meet New People",
    heading: "Meet someone new with random stranger chat",
    description: "Discover Bloom Chat's random matching for adults 18+. Talk to new people, start with text, and explore audio and video conversations at your own pace.",
    intro: "A new conversation can start without a shared contact list. Bloom Chat brings two strangers together through random matching, giving adults a way to meet new people, share interests and see where a conversation goes.",
    sections: [
      { title: "How random matching works", text: "Choose Find a match in the Bloom app to look for another available person. Start a one-to-one text conversation, ask about a shared interest, or use an icebreaker. You can leave a conversation and search for someone else when you want a fresh start. Matching depends on who is online and the preferences available to your account." },
      { title: "Text first, then audio or video", text: "Get to know someone through text before choosing a voice or video call. Calling availability depends on your account and the app's unlock rules. You choose whether to accept a call and can mute or leave it. Random chat is a way to meet people; it does not require you to share a personal phone number with your match." },
      { title: "Keep a good connection going", text: "When you both want to stay in touch, use Bloom's friend features to continue the connection. An illustrated avatar and Bloom ID let you introduce yourself without immediately sharing personal contact details. Keep sensitive information private, and use the chat or profile safety controls to block or report unwanted behaviour." },
    ],
    faqs: [
      { question: "Is Bloom Chat for adults only?", answer: "Yes. Bloom Chat is for people aged 18 or above, or the higher minimum legal age where they live. It is not a chat service for children." },
      { question: "Can I move on to another stranger?", answer: "Yes. You can end a random conversation and look for a new match. A new connection depends on availability and your matching preferences." },
      { question: "Is random chat the same as dating?", answer: "No. Random chat starts a conversation with someone new. Dating Cards are a separate way to discover people with dating in mind; neither feature guarantees a relationship." },
    ],
  },
  {
    path: "/dating",
    label: "Dating & connections",
    title: "Dating App & Meaningful Connections",
    heading: "Find dating connections through conversation",
    description: "Explore Bloom Chat's Dating Cards, discover shared interests and get to know new people through text, audio and video. An adult community for ages 18+.",
    intro: "Bloom Chat combines dating discovery with room to talk. Explore suggested profiles, find shared interests and build a connection one conversation at a time, rather than rushing to share your personal contact details.",
    sections: [
      { title: "Discover people with Dating Cards", text: "Dating Cards show a selection of suggested profiles that refresh over time. Look at interests and profile information to decide who you would like to know better. Available likes, Super Likes and discovery options depend on the account or subscription you use. A suggestion is an introduction, not a promise of compatibility." },
      { title: "Let shared interests start the conversation", text: "A favourite song, a hobby or a travel story can make a better opening than a generic greeting. Use Bloom's discovery and friend features to connect, then get to know someone through chat. Audio and video offer another way to talk when both people are comfortable and the calling options are available." },
      { title: "Date at your own pace", text: "You decide what to share and when to continue a conversation. Respect the other person's boundaries and consent. Use block and report controls if an interaction becomes uncomfortable. If you choose to meet outside the app, take time to plan a public meeting and tell someone you trust." },
    ],
    faqs: [
      { question: "Can I use Bloom Chat to make friends too?", answer: "Yes. Random matching and people discovery offer ways to meet new adults for conversation and friendship as well as dating. Be clear about what you are looking for." },
      { question: "Does Bloom guarantee a match or relationship?", answer: "No. Connections depend on who is available, personal preferences and mutual interest. A subscription does not guarantee a date or a relationship." },
      { question: "Do I need to share my phone number with a match?", answer: "You can talk through Bloom's in-app messaging and available calling features without giving your personal phone number to another member." },
    ],
  },
  {
    path: "/creators",
    label: "Creators & earnings",
    title: "Creator Community, Live Conversations & Earnings",
    heading: "Build connections as a Bloom creator",
    description: "Learn about Bloom Chat's creator community, live conversations, Coins and eligible earnings. Creator approval and payout rules apply; income is not guaranteed.",
    intro: "For people who enjoy connecting with an audience, Bloom's creator programme offers a place for conversation and entertainment. Approved creators can receive Coins from members and request withdrawals of eligible earned balances under the programme's rules.",
    sections: [
      { title: "Apply before you start earning", text: "Creator access requires an application and verification. The app guides applicants through a live selfie and a separate code-photo step before review. Earnings features stay locked while approval is pending. Check the requirements shown in the app, and complete verification only through the official creator flow." },
      { title: "Connect through conversation and entertainment", text: "Bring your personality, interests and creative skills to your interactions. Bloom supports text conversations and audio/video calling, with a separate Creator Mailbox for approved creators. Live conversation and public live broadcasting are different features; check the app for the formats currently available to your account." },
      { title: "Understand Coins and withdrawals", text: "Approved creators can receive Coins from members. The app shows eligible earnings and withdrawal requests separately from Coins purchased for spending. Review the current fees, conversion terms, minimum withdrawal and supported payout methods before participating. Approval, audience size and time spent online do not guarantee earnings or a fixed income." },
    ],
    faqs: [
      { question: "Can everyone withdraw Coins?", answer: "No. Creator earnings and withdrawals are subject to approval, eligible earned balances and the current programme rules. Purchased spending Coins are not the same as creator earnings." },
      { question: "Does Bloom promise daily income?", answer: "No. Creator earnings depend on eligible member activity and programme terms. Bloom does not promise a salary, a minimum audience or guaranteed daily income." },
      { question: "How do I check creator availability?", answer: "Use the creator section in the app to see application availability, your review status and the features enabled for your account. This website currently offers an early-access waitlist." },
    ],
  },
];
