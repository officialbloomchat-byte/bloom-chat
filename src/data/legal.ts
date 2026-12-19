import { siteConfig } from "@/config/site";

export interface LegalParagraph {
  leadIn?: string;
  boldText?: boolean;
  text: string;
}

export interface LegalTable {
  headers: string[];
  rows: string[][];
  captionNote?: string;
}

export interface LegalContactRow {
  label: string;
  value: string;
  note?: string;
}

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: LegalParagraph[];
  subheading?: {
    title: string;
    paragraphs: LegalParagraph[];
  };
  table?: LegalTable;
  afterTableParagraphs?: LegalParagraph[];
  contactRows?: LegalContactRow[];
  bullets?: string[];
}

export interface LegalDocument {
  slug: "privacy" | "terms" | "license";
  title: string;
  subtitle: string;
  statusLabel: string;
  lastUpdated: string;
  effectiveDate: string;
  version: string;
  highlights: string[];
  sections: LegalSection[];
}

export const legalDocuments: Record<LegalDocument["slug"], LegalDocument> = {
  terms: {
    slug: "terms",
    title: "Bloom Chat Terms of Service",
    subtitle:
      "Draft for review. Effective from [effective date]. Version [version number].",
    statusLabel: "Draft for review",
    lastUpdated: "18 December 2026",
    effectiveDate: "[effective date]",
    version: "[version number]",
    highlights: [
      "Strictly 18+ only (or higher local legal age). A parent cannot enrol a minor.",
      "Zero tolerance for nudity, explicit sexual content, non-consensual imagery, harassment, or recording another person's session.",
      "Clear rules for Random Matches, Paid Gender Filters, Metered Calls, Refunds, and EEA 14-day withdrawal rights.",
      "Optional Creator Mode rules covering verified identity, permitted offers, ownership, payouts, and holds.",
      "Moderation appeals open for at least 6 months, plus India Grievance Officer and EU DSA remedies.",
    ],
    sections: [
      {
        id: "who-can-use-bloom-chat",
        title: "1. Who can use Bloom Chat",
        paragraphs: [
          {
            text: "These Terms are between you and [operator’s full legal name], trading as Bloom Chat, with its registered office at [full address, country and registration number]. We use “Bloom” and “we” for that business. The contact details in section 18 are available even if you cannot sign in.",
          },
          {
            leadIn: "You must be at least 18",
            text: "and old enough to enter this agreement and use the service where you are. A higher local age applies. A parent cannot enrol a minor. Only use Bloom where we offer it legally. Do not bypass a location, age or safety restriction.",
          },
          {
            text: "Accept these Terms to create an account. We explain data use in the Privacy Policy and ask separately for choices that need consent. Creator terms in sections 9–12 apply when you also accept Creator Mode. Save a copy of the terms and each offer you accept.",
          },
          {
            text: "Use accurate account and age details. You may use a display name. Keep access codes private, use only your own account and tell us promptly about suspected misuse. We may ask for a proportionate age or account check. Access may pause while we check. You can seek review if the result is wrong.",
          },
        ],
      },
      {
        id: "random-matches-and-friends",
        title: "2. Random matches and friends",
        paragraphs: [
          {
            text: "Choose text, audio or video. Bloom pairs you from the available eligible pool, taking account of your mode, blocks, safety restrictions and any filter you activate. Ordinary matches are free unless we show a price and you agree before entering a paid session.",
          },
          {
            text: "End or skip a conversation at any time. A friend connection requires acceptance by both people. Either person can remove it. Blocking prevents that account from sending you new messages, calling you or matching with you again while the block remains. Report anyone trying to get around a block.",
          },
        ],
      },
      {
        id: "paid-gender-filters",
        title: "3. Paid gender filters",
        paragraphs: [
          {
            text: "A filter limits matches to profiles that selected the chosen category and opted into filtered matching. We do not certify gender from documents, voice or appearance. A match may decline or leave. We cannot promise a wait time, friendship or reply.",
          },
          {
            text: "If no eligible profile is available, wait, cancel or actively choose another category. We never silently widen the filter. We do not consume a per-match purchase until an eligible connection is made. Section 8 covers a failed filter or unavailable paid service.",
          },
        ],
      },
      {
        id: "conduct-in-every-part-of-bloom",
        title: "4. Conduct in every part of Bloom",
        paragraphs: [
          {
            text: "The same rules apply to profiles, usernames, previews, posts, messages, audio, video, friend chats and paid or private sessions. A subscription, tip or invitation never buys consent. Anyone can decline, stop or leave without having to explain.",
          },
          {
            leadIn: "What is welcome.",
            text: "Adults may talk respectfully about relationships, identity, sexual orientation or sexual health in a non-graphic way. Respect each person’s boundaries. Stop a personal topic if the other person objects. Creators can sell lawful, non-explicit conversations and original work, such as music lessons, art or language practice.",
          },
          {
            leadIn: "Sexual boundaries.",
            text: "Do not display nudity or intimate body parts, perform or request sexual acts, distribute pornography or use explicit sexual text or audio. Do not offer or seek sexual services, paid sexual conversations, escort arrangements or off-platform sexual transactions. These restrictions apply even between consenting adults.",
          },
          {
            leadIn: "Privacy and safety.",
            text: "Do not harass, threaten, stalk, discriminate, extort, impersonate or exploit anyone. Do not expose personal details, make deceptive synthetic media or share intimate material without consent. Do not record, screenshot, rebroadcast or publish another person’s session. This rule preserves lawful reporting, evidence and legal rights.",
          },
          {
            leadIn: "Integrity.",
            text: "No fraudulent payments, fake engagement, scams, spam, scraping, automated accounts, security interference or ban evasion. Do not use another person’s work without permission, circulate unlawful content, incite violence, promote terrorism or use Bloom to facilitate a crime. Do not mislead anyone about who is responding.",
          },
        ],
      },
      {
        id: "child-safety",
        title: "5. Child safety",
        paragraphs: [
          {
            text: "Never involve a minor in a chat, call or creator post. We prohibit grooming, exploitation, sexualisation of minors, attempts to obtain abusive material and depictions that facilitate abuse, including manipulated material. If someone may be underage, end the interaction and report it immediately.",
          },
          {
            leadIn:
              "Do not download, copy or forward suspected child abuse material.",
            text: "Give us the account, content reference and time through Report or the safety channel in section 18. Where required, report directly to the appropriate authority too. In India, knowledge or apprehension of a POCSO offence must be reported to the Special Juvenile Police Unit or local police. An in-app report does not replace that report.",
          },
          {
            text: "We restrict access, protect relevant evidence and make required reports without waiting for a final internal finding. If someone is in immediate danger, contact local emergency services.",
          },
        ],
      },
      {
        id: "reports-removal-and-urgent-help",
        title: "6. Reports, removal and urgent help",
        paragraphs: [
          {
            text: "Use Report on a profile, call, recent interaction or post. Anyone, including a person without an account or their authorised representative, can use [public safety reporting URL] or the safety email in section 18. You may block and leave first. Reporting remains available afterwards.",
          },
          {
            text: "Include the account or item, approximate time and a brief reason. Provide a link if available and a safe way to reach you. For an intellectual property claim, identify the work, the disputed use, your authority and why you believe the use is unauthorised. For an illegal-content notice, identify the location and legal concern, and confirm your good-faith belief in its accuracy. We accept protected reports without identity details where law permits.",
          },
          {
            text: "For exposure, non-consensual imagery, impersonation, a sexual deepfake or a threat, select the urgent category. You need not contact the other person or send us a new copy. We prioritise protection, restrict access or remove qualifying material within applicable deadlines, and review related accounts. We limit disclosure of your identity to what safety, fairness or law requires.",
          },
        ],
      },
      {
        id: "prices-renewals-and-paid-conversations",
        title: "7. Prices, renewals and paid conversations",
        paragraphs: [
          {
            text: "Before purchase, we show the seller, creator if any, service, currency, total price including applicable taxes and fees, duration or charging unit, spending limit and cancellation terms. A paid option needs your active confirmation. Bloom supplies the paid access described at checkout. A store may handle billing under its disclosed terms. A creator sets the experience described in their offer.",
          },
          {
            leadIn: "Metered calls.",
            text: "Both people must accept. Billing begins only when the paid connection is established. Waiting, ringing and disconnected time are free. We measure connected seconds at the displayed rate. Billing stops at the first of exit, block, disconnect, safety interruption or the agreed cap. Reconnecting or increasing the cap requires fresh approval. We issue an itemised receipt.",
          },
          {
            leadIn: "Other purchases.",
            text: "Each paid post states its access period. Each paid reply offer states the promised response and deadline. A one-time purchase does not renew. A recurring plan renews only under a separate mandate showing the interval and amount. We give required reminders and obtain fresh approval for changes when required.",
          },
          {
            text: "Cancel renewal in Billing or through the purchasing store before the displayed renewal time. We show confirmation and the access end date. Uninstalling the app does not cancel a store subscription. Contact us if cancellation fails or you lose access.",
          },
        ],
      },
      {
        id: "failed-purchases-refunds-and-withdrawal",
        title: "8. Failed purchases, refunds and withdrawal",
        paragraphs: [
          {
            leadIn: "Failed matches.",
            text: "If we connect you to a profile outside your selected category because of a system error, we restore the match entitlement or refund the charge. Report a profile that appears deceptive. We review misrepresentation separately without requiring proof of anyone’s gender. If a timed pass cannot deliver even one eligible connection during the entire paid period for reasons outside your control, we offer a refund or an extension at your choice.",
          },
          {
            leadIn: "Failed delivery.",
            text: "We reverse duplicate or incorrect charges. We refund a missed paid reply, an inaccessible purchase we cannot restore and any undelivered part of a paid session. We review unexplained disconnections, misleading offers and reported abuse against session and transaction records. You may stop an unsafe session without paying for the remaining time. We never require you to resume contact to get help.",
          },
          {
            leadIn: "Completed purchases.",
            text: "Where law permits, a change of mind, a declined friend request or lack of personal chemistry alone does not justify a refund for a correctly supplied service. Your rights for defects, non-delivery, misleading descriptions or unauthorised transactions remain.",
          },
          {
            leadIn: "How to claim.",
            text: "Select the transaction in Billing or contact support with the receipt ID and issue. Never send a PIN, password or full card number. We acknowledge the claim, review the evidence and explain the outcome. We initiate approved refunds to the original payment method within seven business days or sooner if required. For store-controlled refunds, we help you use the store’s process and remain responsible for our own obligations. You may dispute a charge lawfully with your provider.",
          },
        ],
        subheading: {
          title: "EEA withdrawal rights",
          paragraphs: [
            {
              text: "If you are an eligible consumer buying at a distance, you generally have 14 days from the contract date to withdraw. Send a clear statement by email or post to the operator in section 18. You can write “I withdraw from my purchase of [service], ordered on [date] under [order ID]” and include your name, address and the date. Sign if sent on paper. No particular wording is required.",
            },
            {
              text: "We request express consent before starting early. For services, a lawful proportionate charge may apply for work requested and supplied. Loss of withdrawal rights requires full performance and the required prior acknowledgements. For digital content supplied immediately, the right may end when supply begins only if the required express agreement, acknowledgement of loss and confirmation were given. We reimburse qualifying withdrawals within the applicable statutory period.",
            },
          ],
        },
      },
      {
        id: "joining-creator-mode",
        title: "9. Joining Creator Mode",
        paragraphs: [
          {
            text: "Creator Mode is optional and available only in approved locations. Before offering paid posts, replies or calls, accept these creator terms and the fee and payout schedule shown during onboarding. Complete our age, identity, payout-account ownership and applicable tax checks. Give accurate information and update it when it changes.",
          },
          {
            text: "You may use a public creator name. Only the verified person may run the account or perform the interaction. No undisclosed managers, substitutes, bots or simulated replies. No one else may receive credentials or access private fan messages. We may require proportionate repeat checks if we suspect compromise, fraud, underage use or a change of payout details.",
          },
        ],
      },
      {
        id: "what-creators-may-sell",
        title: "10. What creators may sell",
        paragraphs: [
          {
            text: "Describe each lawful offer accurately, including the price, duration, deliverable and deadline. Mark paid promotions and disclose any material sponsorship. Supply what you promised or cancel the order so the buyer can be refunded. You may decline or end any call for safety. Tell us if a buyer pressures you to break the rules.",
          },
          {
            text: "Do not sell access to someone’s personal contact details, arrange paid dates or offline services, solicit off-platform payments for Bloom transactions or mislead buyers about earnings or relationships. Do not ask for identity documents from buyers. Use buyer information only to fulfil the order and resolve a related dispute. Never export a contact list or use it for unsolicited marketing.",
          },
          {
            text: "We may review paid listings before publication. We do not promise minimum traffic, ranking or earnings. Search and discovery depend on availability, eligibility, blocks and selected filters. A paid promotion, if offered, must be identified.",
          },
        ],
      },
      {
        id: "ownership-permission-and-removal",
        title: "11. Ownership, permission and removal",
        paragraphs: [
          {
            text: "You retain rights to your work. Give Bloom a non-exclusive, worldwide licence to host, format, transmit and display it to the audience you choose, and to protect and moderate the service. We may use necessary providers for these purposes. Creator payments follow section 12. Private messages stay limited to delivery, support, safety and lawful processing. External advertising using your likeness needs separate permission.",
          },
          {
            text: "Only upload work you own or have permission to use. At launch, creator uploads may feature only the verified creator. Do not post recordings of matches or other identifiable people, even friends. Anyone depicted may request removal without an account. Buyers receive personal viewing access for the stated term. They cannot copy, resell, distribute or train a model on the work.",
          },
        ],
      },
      {
        id: "earnings-withdrawals-and-disputes",
        title: "12. Earnings, withdrawals and disputes",
        paragraphs: [
          {
            leadIn: "Your statement.",
            text: "Before you activate an offer, we show what the buyer pays, the share or fee we retain and what you can earn. The creator schedule identifies the calculation base, taxes, processing costs, payout currency, conversion terms, clearance period, minimum withdrawal, expected transfer time and supported payment methods. You may save it. We do not change fees on completed orders retrospectively.",
          },
          {
            leadIn: "Calculation.",
            text: "We start with settled consideration for delivered purchases. We deduct only the disclosed platform and processing fees, applicable tax withholding, and properly attributed refunds or chargebacks. No amount is deducted twice. Statements show pending, available, held, reversed and transferred sums with reasons. You remain responsible for your filings. We supply withholding records where required.",
          },
          {
            leadIn: "Withdrawal.",
            text: "Request an available balance to your verified payout account. The earnings ledger is a record of what we owe. It cannot be topped up, transferred to users or spent as money. We give a reference for each transfer. If a transfer fails, we return the amount to the available balance once the bank confirms the failure and help you correct the details.",
          },
          {
            leadIn: "Limited holds.",
            text: "We may temporarily hold sums reasonably linked to suspected fraud, coercion, identity problems, a disputed transaction or a binding legal restriction. We release unrelated cleared amounts unless the restriction covers them. Where permitted, we explain the reason, amount, evidence needed and review date. We review open holds at least every 14 days and release funds promptly when the basis ends. You can challenge a hold under section 14.",
          },
          {
            leadIn: "Reversals.",
            text: "We may adjust future earnings for an evidenced overpayment or an attributable reversal after giving a breakdown and opportunity to dispute it, to the extent lawful. A complaint alone does not forfeit earned funds. We correct calculation errors and release any excess reserve.",
          },
          {
            leadIn: "Leaving Creator Mode.",
            text: "Stop new orders at any time. We resolve incomplete orders by delivery if safe and agreed, or by refund. On closure we settle undisputed net sums under the schedule, waiving the ordinary minimum where lawful and technically possible. If transfer remains impossible, we explain how to claim the balance or deal with it under applicable unclaimed-money rules.",
          },
          {
            text: "When you remove a post, we stop new sales, address existing paid access through replacement by agreement or refund, and end the display licence. Limited copies may remain only as described in the Privacy Policy for lawful retention, disputes or security.",
          },
        ],
      },
      {
        id: "moderation-and-restrictions",
        title: "13. Moderation and restrictions",
        paragraphs: [
          {
            text: "We assess reports, account behaviour and submitted evidence. We use matching and security checks to flag suspected misuse. Authorised reviewers assess context, severity, credibility, past conduct and risk. We may warn, reduce visibility, remove material, stop a session, restrict a feature, pause monetisation or suspend an account. Severe or repeated abuse can lead to a permanent ban.",
          },
          {
            text: "We may act immediately to protect people, prevent fraud, preserve evidence or follow law. We provide reasons, the affected item or feature, the duration if known, the role of automated tools and the available appeal route, unless lawful confidentiality or safety limits what we may say. We use human review before a final decision to permanently ban a person or impose a material earnings restriction. Urgent temporary safeguards may apply first.",
          },
        ],
      },
      {
        id: "complaints-and-appeals",
        title: "14. Complaints and appeals",
        paragraphs: [
          {
            text: "Use Help, the public reporting form or section 18. Provide the decision reference if available, what went wrong and any safe supporting detail. If you lack access, give the account reference or a description. We acknowledge complaints within 24 hours and aim to resolve ordinary complaints within seven days. Shorter statutory deadlines take priority, including for urgent removal and lawful orders.",
          },
          {
            text: "You can request a free review of a moderation, payment or account decision for at least six months after notice. A qualified reviewer can reverse, narrow or uphold it. We explain the outcome, restore access or correct balances if appropriate, and tell you about available further remedies. We protect good-faith reporting even if the evidence is inconclusive.",
          },
          {
            text: "In India, eligible intermediary complaints may go to the Grievance Appellate Committee under the applicable rules, generally within 30 days of the officer’s decision. Check the relevant route promptly if we do not respond on time. Where the EU Digital Services Act applies, eligible users can also use certified out-of-court settlement, contact their Digital Services Coordinator or go to court. Privacy complaints follow the Privacy Policy. Our review window never cuts short statutory rights.",
          },
        ],
      },
      {
        id: "ending-your-account",
        title: "15. Ending your account",
        paragraphs: [
          {
            text: "Choose Delete Account or contact us. We disable discovery and new purchases, stop renewals we control and explain any separate store cancellation. We handle unfulfilled paid access and outstanding earnings under sections 8 and 12. A pending settlement does not require a public profile to stay visible. Rights requests, complaints and lawful payment claims survive closure.",
          },
        ],
      },
      {
        id: "service-changes-and-responsibility",
        title: "16. Service changes and responsibility",
        paragraphs: [
          {
            text: "We may update, limit or discontinue features for safety, maintenance, law, product changes or commercial reasons. We notify affected users reasonably in advance of material changes where possible and explain the impact on paid access. Urgent security and legal action may be immediate. We honour existing paid terms or provide the appropriate remedy for unused access. Prospective changes requiring agreement take effect for you only after acceptance.",
          },
          {
            text: "We take reasonable care in providing Bloom. We cannot guarantee another person’s identity, conduct or reaction, continuous connectivity or that another participant will obey the capture rules. Avoid sharing your address, financial credentials or anything that could expose you to harm. We remain responsible for our duties under law.",
          },
          {
            leadIn: "Business use only.",
            text: "Where you act in a business capacity and law permits, we exclude indirect loss and loss of anticipated profit. Our aggregate contractual liability to that business for ordinary service failures is limited to the greater of INR 10,000 and the platform fees we retained from it in the 12 months before the event. This limit does not reduce amounts owed, consumer remedies, statutory data protection claims or liability for fraud, wilful misconduct, gross negligence, death or personal injury, or anything the law protects from limitation.",
          },
        ],
      },
      {
        id: "applicable-law-and-disputes",
        title: "17. Applicable law and disputes",
        paragraphs: [
          {
            text: "Indian law governs this agreement to the extent permitted. Courts at [Indian city with a genuine jurisdictional connection] have jurisdiction where a choice is valid. You keep all mandatory protections and rights to use a competent local court, consumer commission, privacy authority, statutory appeal or regulator. Contacting us first is encouraged where safe. No compulsory private mediation, shortened claim period or waiver overrides those rights.",
          },
          {
            text: "If a clause cannot be enforced, the rest continues where legally possible. The specific accepted offer governs its price and delivery. Creator terms govern creator earnings. Mandatory law takes priority. No private agreement between users changes our safety rules.",
          },
        ],
      },
      {
        id: "contact-and-legal-notices",
        title: "18. Contact and legal notices",
        paragraphs: [],
        contactRows: [
          {
            label: "Operator and customer care",
            value:
              "[registered legal name, postal address, phone and support email]",
          },
          {
            label: "Grievance Officer, India",
            value:
              "[name, designation, address, phone, email and complaint link]",
          },
          {
            label: "Urgent safety and child protection",
            value: "[monitored safety email and public reporting link]",
          },
          {
            label: "Privacy and EEA contacts",
            value: "[privacy email and applicable EU service contact]",
            note: "See the Privacy Policy for representatives and privacy rights.",
          },
        ],
      },
    ],
  },

  privacy: {
    slug: "privacy",
    title: "Bloom Chat Privacy Policy",
    subtitle:
      "Draft for review. Effective from [effective date]. Version [version number].",
    statusLabel: "Draft for review",
    lastUpdated: "18 December 2026",
    effectiveDate: "[effective date]",
    version: "[version number]",
    highlights: [
      "Adults 18+ only — we verify age eligibility before matching and do not require precise GPS or address book access.",
      "We do not sell your personal data, use private conversations/calls to train general-purpose AI models, or run cross-service ad targeting on chat or gender choices.",
      "Full transparency table of every data category and EU GDPR legal basis, plus Indian DPDP consent & Eighth Schedule language support.",
      "Clear retention timelines (30-day removal for closed accounts, friend messages, and unmatched random chats).",
      "Dedicated rights routes for India (including nomination & Data Protection Board) and EEA (GDPR access, erasure, portability & supervisory authorities).",
    ],
    sections: [
      {
        id: "who-handles-your-information",
        title: "1. Who handles your information",
        paragraphs: [
          {
            text: "[legal entity name and registration number], trading as Bloom Chat, of [registered address and country], decides why and how Bloom uses personal information. We are the Data Fiduciary in India and the controller where the EU General Data Protection Regulation applies. Contact [privacy email]. See section 10 for help in your region.",
          },
          {
            text: "This notice covers people who browse Bloom, create an account, chat with a stranger, add friends, buy access or receive creator earnings. It also covers people who report a problem or appear in material another person submits. It applies to text, audio and video, including private and paid sessions.",
          },
          {
            leadIn: "Before you join.",
            text: "You must be 18 or older and meet any higher local age requirement. We check eligibility before matching. A verification provider may return an age result and transaction reference. If we suspect underage use, we pause access, check the report, remove ineligible accounts and keep only what is needed for safeguarding, required reporting and lawful records. Use [public safety form] if a child may be at risk. Never send a copy of suspected abusive material.",
          },
        ],
      },
      {
        id: "what-other-people-can-see",
        title: "2. What other people can see",
        paragraphs: [
          {
            leadIn: "A random match",
            text: "sees your display name, the profile fields marked visible and what you send or enable during the interaction. A camera can reveal your surroundings. Check your preview before joining. A person may be able to capture material despite our rules. Avoid showing private documents or sharing contact or bank details.",
          },
          {
            leadIn: "A friend",
            text: "can resume direct contact after both of you agree. Removing a friend ends that link. Blocking prevents new contact from that account. Copies already seen or lawfully retained by another person may remain outside our control.",
          },
          {
            leadIn: "A creator or buyer",
            text: "sees the display identity and the offer, messages or order status needed for the interaction. We keep identity documents, bank details, tax records and legal contact details out of ordinary profiles and chats. Mandatory trader disclosures may identify a business seller. We explain those before listing.",
          },
          {
            leadIn: "A paid filter",
            text: "may let someone infer your self-selected gender category even if it is hidden on your profile. You choose separately whether to join filtered matching. We explain this choice in section 4.",
          },
        ],
      },
      {
        id: "information-we-use-and-why",
        title: "3. Information we use and why",
        paragraphs: [
          {
            text: "We collect information from you, your device, people you interact with, reporters and verification, payment or app-store providers. We identify mandatory fields when you use a feature. This table gives the main EU basis for each use. Section 4 explains the additional conditions for sensitive data and how Indian consent works.",
          },
        ],
        table: {
          headers: ["Use", "Information and purpose", "EU legal basis"],
          rows: [
            [
              "Account and age",
              "Login email or phone, account ID, age confirmation and eligibility result to open and protect an adult account.",
              "Contract for sign-in. Legitimate interests in age safety or an applicable legal duty for checks.",
            ],
            [
              "Chat and friends",
              "Display name, profile, available status, matches, blocks, requests, text and attachments to connect you and deliver messages.",
              "Contract for the features you request. Legitimate interests in enforcing blocks.",
            ],
            [
              "Audio and video",
              "Live streams, session and routing IDs, connection times and quality events to carry a call, fix faults and stop billing.",
              "Contract for calls and billing. Legitimate interests in reliability.",
            ],
            [
              "Optional filter",
              "The category you volunteer for matching and the category you request for a filtered search.",
              "Consent for the two choices separately. See section 4.",
            ],
            [
              "Posts and purchases",
              "Creator files, audience, offer, receipt, order ID, price, tax, access, refund and payment status to fulfil and settle orders.",
              "Contract. Applicable legal obligations for records and tax.",
            ],
            [
              "Creator checks",
              "Legal name, age and ID result, required tax details, verified bank reference and payout records to verify and pay creators.",
              "Contract where necessary, applicable legal duties and fraud prevention interests.",
            ],
            [
              "Safety and support",
              "IP, device and app details, diagnostic logs, reports, flagged items, complaint history and transaction evidence to stop abuse and answer requests.",
              "Legitimate interests in safety, security and redress. Applicable legal duties for orders and reporting.",
            ],
          ],
          captionNote:
            "A legal obligation applies under EU law only where it qualifies under Article 6(1)(c) and (3) GDPR. We evaluate foreign requirements separately. Optional marketing, if offered, uses your selected contact channel with separate consent.",
        },
      },
      {
        id: "choices-sensitive-information-and-matching",
        title: "4. Choices, sensitive information and matching",
        paragraphs: [
          {
            leadIn: "In India",
            text: "we describe the data and the service it enables before seeking a clear affirmative choice. We rely on consent for specified purposes, or a particular permitted use where its conditions are met, such as responding to information you voluntarily supply for a request. Binding orders, disclosures, exemptions and retention are assessed under applicable law. We do not treat the EU grounds in section 3 as independent Indian permissions.",
          },
          {
            text: "We make notice and consent choices available in English or a requested language listed in the Eighth Schedule to the Indian Constitution through [language selector or assistance link]. When needed we obtain specific written or electronic permission for sensitive information. You may refuse or withdraw optional uses without losing unrelated features.",
          },
          {
            leadIn: "Your own category.",
            text: "You may join ordinary matching without disclosing a gender. If you choose to appear in a selected category, people searching that category may infer it. Turn participation off to leave future filtered searches. We do not determine gender from names, ID, appearance, video or voice.",
          },
          {
            leadIn: "Your search choice.",
            text: "We use the requested category only to select available consenting profiles for that search. We clear the choice at the end of the search. We do not show your selection to others as a profile field, build a history of partner preferences or infer sexual orientation for recommendations or advertising.",
          },
          {
            leadIn: "Sensitive information.",
            text: "Gender or a photograph alone does not automatically fall within GDPR Article 9. A conversation, combination of choices or file could reveal sex life, orientation, health or other protected information about you or another person. Avoid sharing it unnecessarily. You cannot authorise sensitive processing for someone else by uploading their information.",
          },
          {
            text: "Where a chosen feature needs sensitive processing, we identify the purpose and request separate explicit consent if that is the applicable condition. Otherwise we need another valid Article 9 condition, for example where strictly necessary for legal claims. We disable the use where no valid condition exists. We handle offence information only where the law permits and required safeguards are in place.",
          },
          {
            leadIn: "Withdraw or object.",
            text: "Use Privacy Settings or section 10. Withdrawal is as easy as giving consent. It ends future consent-based use without changing past lawful use. We instruct relevant providers to stop and erase as required. A feature may stop working if it depends on that information. Ending a search does not cancel a recurring plan.",
          },
        ],
      },
      {
        id: "calls-moderation-and-device-access",
        title: "5. Calls, moderation and device access",
        paragraphs: [
          {
            leadIn: "Microphone and camera.",
            text: "You decide when to enable them and can mute or leave at any time. Use device permissions to prevent future access. You can still use text chat. Our proposed call service routes live streams through a relay. Bloom does not routinely save audio or video of live calls, create call transcripts or use face or voice recognition for matching. A voice note or uploaded video is stored as a message or post.",
          },
          {
            text: "We use connection events, timestamps and technical errors for delivery, security, call quality and billing disputes. We do not require precise GPS, your address book or background audio for random matching. IP information can indicate approximate country or region for security and service eligibility.",
          },
          {
            leadIn: "Reports.",
            text: "When someone reports an incident, we may receive the session reference, the reporter’s description and material they select. We can review relevant stored messages, attachments or posts and related account and transaction records. A live call that was not recorded may be impossible to replay. You can still report it using the account, time or session reference.",
          },
          {
            text: "Authorised safety staff may restrict access, handle appeals and preserve or disclose evidence under law. We protect reporter details and redact third-party information where appropriate. We use no private conversations, call streams or verification files to train general-purpose AI models.",
          },
          {
            leadIn: "Matching and automated checks.",
            text: "Availability, chosen mode, blocks, eligibility and active filters narrow the pool. We then select a match at random. Security rules may flag rapid account creation, repeated abuse signals or unusual payment activity. A temporary safety pause may interrupt access. A reviewer assesses serious restrictions and contested cases. Ask for human review, give your view or challenge an error through section 10. We do not make solely automated final decisions with legal or similarly significant effects.",
          },
          {
            leadIn: "App storage and marketing.",
            text: "We use essential tokens and local storage to keep you signed in, prevent abuse and remember safety choices. Essential alerts cover purchases, account security and legal notices. We require separate permission before optional advertising, analytics or marketing technologies where required. We list optional tools, their providers, purposes and lifetimes in [tracking settings or cookie notice] before use. You can reject them and change your mind.",
          },
        ],
      },
      {
        id: "who-else-receives-information",
        title: "6. Who else receives information",
        paragraphs: [
          {
            text: "We share the public, matched or purchased parts of your profile and work with the audience described in section 2. We do not sell your personal data or use your chat or gender choices for cross-service targeted advertising.",
          },
          {
            leadIn: "Service providers.",
            text: "Hosting, storage, call relay, authentication, message delivery, support and security vendors process the information necessary to run their part of Bloom. We require providers acting on our instructions to restrict use, protect data, report incidents and assist with rights and deletion. See [provider list and countries URL].",
          },
          {
            leadIn: "Verification.",
            text: "When a check is needed, the named provider may ask you directly for an ID, date of birth and a photograph. We explain the provider, checks, alternative review route and retention period before submission. Bloom ordinarily receives the outcome and reference. A technical biometric check to identify you uniquely requires a separate legal assessment and notice before activation. We do not place raw identity files in chat.",
          },
          {
            leadIn: "Payments.",
            text: "The store or payment provider collects payment credentials. We receive transaction status, a reference and limited billing data. Our payout and tax partners may need identity, bank, withholding and settlement data. Providers that decide their own fraud, tax or regulatory purposes explain those uses in their own notices, linked at checkout or verification.",
          },
          {
            leadIn: "Authorities and advisers.",
            text: "We may disclose necessary information to statutory authorities, courts, child protection bodies or professional advisers for valid orders, required reports, safety or legal claims. We check authority, scope and lawful basis. We may share limited information with a prospective buyer under confidentiality during a business transfer. We notify you and obtain any required consent before a materially different use.",
          },
        ],
      },
      {
        id: "processing-outside-your-country",
        title: "7. Processing outside your country",
        paragraphs: [
          {
            text: "We store or access information in [actual hosting, support and processing countries]. A match, creator or viewer you choose to reach may be abroad. We apply relevant Indian restrictions, sector rules and any applicable storage requirements.",
          },
          {
            text: "For regulated EEA transfers we use a relevant adequacy decision, appropriate safeguards such as the European Commission’s standard contractual clauses with necessary supplementary measures, or a narrowly applicable legal exception. We assess onward transfers and foreign demands separately. See [transfer list with destination, recipient and mechanism] or request a copy of relevant safeguards from our privacy contact. We may redact protected information.",
          },
        ],
      },
      {
        id: "retention-and-account-deletion",
        title: "8. Retention and account deletion",
        paragraphs: [
          {
            text: "The following periods describe ordinary service use. We separate records we must keep for law, security or a specific dispute from information available in the app.",
          },
        ],
        table: {
          headers: ["Information", "How long we use or retain it"],
          rows: [
            [
              "Account and connections",
              "While active. We hide the profile and stop discovery on closure. We remove ordinary account and friend data within 30 days, subject to required records and other people’s separate rights.",
            ],
            [
              "Matching choices",
              "Search choice ends with that search. A volunteered matching category lasts until changed, withdrawn or account closure. We keep a limited record of consent where needed to show compliance.",
            ],
            [
              "Random chat",
              "An unmatched conversation disappears from the app when the session ends. Ordinary text and attachments are removed from active storage within 30 days of the session unless both people continue the thread as friends.",
            ],
            [
              "Friend messages and creator posts",
              "Remain available while the conversation or offer is active. When removed or the account closes, we delete ordinary live copies within 30 days. A recipient’s separate copy may remain. Purchases are resolved under the Terms.",
            ],
            [
              "Live sessions",
              "Streams pass through transient technical buffers. We keep no routine replay. Billing events follow the financial record rules. Security events follow the log rules below.",
            ],
            [
              "Verification and payments",
              "Provider ID files follow [verified retention period and trigger]. We keep a result while needed for eligibility. Required identity, tax, invoice and settlement records follow [jurisdiction-specific retention schedule].",
            ],
            [
              "Reports and security logs",
              "We retain case evidence for investigation, appeal and applicable claims or preservation periods. We restrict security and registration records for legally required periods listed in [records schedule and triggers].",
            ],
            [
              "Recovery copies",
              "Ordinary expired data leaves backup rotation within [verified backup window] after live deletion. We reapply deletion instructions after recovery.",
            ],
          ],
        },
        afterTableParagraphs: [
          {
            leadIn: "Exceptions.",
            text: "A legal hold, binding retention duty or justified claim may extend a period for the affected records. We restrict access, review the reason and erase or irreversibly anonymise when it ends. We act earlier where the law requires, including on withdrawal or expiry of purpose. We instruct processors and notify recipients where required.",
          },
        ],
      },
      {
        id: "security-and-incident-response",
        title: "9. Security and incident response",
        paragraphs: [
          {
            text: "We limit access by role, encrypt transmissions and stored personal data, separate verification and payment information from public profiles, log privileged access and review our providers. No service can promise perfect security. Contact [security reporting email] if you suspect account compromise. Never email us a password, PIN or full payment credential.",
          },
          {
            text: "If personal information is compromised, we investigate, contain the incident, document our response and notify the relevant authorities and affected people as required in each jurisdiction. Where we notify you, we explain the likely impact, practical precautions and how to reach a person for help.",
          },
        ],
      },
      {
        id: "rights-complaints-and-updates",
        title: "10. Rights, complaints and updates",
        paragraphs: [
          {
            text: "Use Privacy Settings or [privacy request email and public form]. This route remains open after closure or suspension and to people without accounts. Describe the issue and give a safe way to reply. We use proportionate identity or authority checks. We protect other people’s rights when providing copies. If we refuse all or part of a request, we explain why and the available challenge, unless prohibited.",
          },
          {
            leadIn: "India.",
            text: "You may seek a summary of processing and sharing details, correct, complete, update or erase information, withdraw consent, raise a grievance and nominate someone to exercise applicable rights in the event of death or incapacity. Use [nomination method]. We provide these routes as service commitments subject to applicable law. Statutory rights operate as their provisions commence.",
          },
          {
            text: "Reach [Indian Grievance Officer, designation, address, phone and email]. We acknowledge grievances within 24 hours and aim to resolve routine cases within seven days, subject to earlier legal deadlines. After using the required internal route, you may approach the Data Protection Board of India where its jurisdiction and complaint process apply.",
          },
          {
            leadIn: "EEA.",
            text: "Where GDPR applies, request access and a copy, correction, erasure, restriction or eligible portability. You may object to legitimate-interest uses on grounds relating to your situation and to direct marketing at any time. We stop direct marketing on objection. For other objections, we stop unless overriding grounds or legal claims justify continued processing.",
          },
          {
            text: "We respond without undue delay, normally within one month. If complexity or volume requires up to two extra months, we explain within the first month. You can complain directly to a supervisory authority or seek a court remedy. Contact [EEA representative if required] or [DPO if appointed].",
          },
          {
            leadIn: "Changes.",
            text: "We notify you before materially new uses, explain your options and obtain fresh permission where needed. A revised notice does not by itself authorise new uses.",
          },
        ],
      },
    ],
  },

  license: {
    slug: "license",
    title: "License & Intellectual Property",
    subtitle:
      "Platform licensing terms, brand & trademark protections, user content rights, and open-source software attributions for Bloom Chat.",
    statusLabel: "Active",
    lastUpdated: "18 December 2026",
    effectiveDate: "18 December 2026",
    version: "v1.0",
    highlights: [
      "Limited, personal, non-commercial license granted to members to access Bloom Chat.",
      "Bloom Chat brand marks, UI design system, and proprietary backend code remain exclusively owned by Bloom Chat Technologies Pvt. Ltd.",
      "Built on respected open-source foundations including Next.js, React, Tailwind CSS, and Lucide.",
    ],
    sections: [
      {
        id: "platform-license",
        title: "1. Limited End-User Platform License",
        paragraphs: [
          {
            text: `${siteConfig.legalEntity} grants you a personal, revocable, non-exclusive, non-transferable, non-sublicensable license to access and use the Bloom Chat web application and related client interfaces solely for personal, non-commercial social discovery and messaging in accordance with our Terms of Service.`,
          },
          {
            text: "You may not copy, modify, distribute, sell, lease, decompile, or create derivative works from Bloom Chat's proprietary source code, visual assets, matching algorithms, or API infrastructure without prior written authorization.",
          },
        ],
      },
      {
        id: "trademarks-branding",
        title: "2. Trademarks & Brand Assets",
        paragraphs: [
          {
            text: `"Bloom Chat", the Bloom Chat lotus-spark emblem, and associated wine-burgundy visual identity elements are proprietary marks of ${siteConfig.legalEntity}. No license or right to use any trademark, service mark, or trade dress is granted by implication or otherwise.`,
          },
        ],
      },
      {
        id: "open-source-attributions",
        title: "3. Open-Source Software Acknowledgments",
        paragraphs: [
          {
            text: "Bloom Chat's web platform incorporates open-source packages licensed under permissive licenses (such as MIT and ISC). We gratefully acknowledge the maintainers of:",
          },
        ],
        bullets: [
          "Next.js (Vercel, Inc.) — MIT License",
          "React & React DOM (Meta Platforms, Inc.) — MIT License",
          "Tailwind CSS (Tailwind Labs, Inc.) — MIT License",
          "Lucide Icons (Lucide Contributors) — ISC License",
          "TypeScript (Microsoft Corporation) — Apache-2.0 License",
        ],
      },
      {
        id: "licensing-inquiries",
        title: "4. Licensing & DMCA / IP Notices",
        paragraphs: [
          {
            text: `For copyright notices, takedown requests, or commercial/press brand licensing inquiries, please contact ${siteConfig.contact.legalEmail} or write to ${siteConfig.legalEntity}, ${siteConfig.address.formatted}.`,
          },
        ],
      },
    ],
  },
};
