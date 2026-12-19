import { promises as fs } from "node:fs";
import path from "node:path";

export interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  city: string;
  lookingFor: string;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

interface BloomStoreData {
  waitlist: WaitlistEntry[];
  contacts: ContactSubmission[];
}

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "bloom-chat-store.json");

// Fallback in-memory store if running in a read-only serverless filesystem
let memoryStore: BloomStoreData = {
  waitlist: [],
  contacts: [],
};

async function readStore(): Promise<BloomStoreData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<BloomStoreData>;
    const store: BloomStoreData = {
      waitlist: Array.isArray(parsed.waitlist) ? parsed.waitlist : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
    memoryStore = store;
    return store;
  } catch {
    return memoryStore;
  }
}

async function writeStore(data: BloomStoreData): Promise<void> {
  memoryStore = data;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Keep memoryStore updated even when filesystem writes are unavailable
  }
}

export async function listWaitlistEntries(): Promise<WaitlistEntry[]> {
  const store = await readStore();
  return store.waitlist;
}

export async function addWaitlistEntry(
  entry: Omit<WaitlistEntry, "id" | "createdAt">
): Promise<{ created: boolean; entry: WaitlistEntry; totalCount: number }> {
  const store = await readStore();
  const normalizedEmail = entry.email.trim().toLowerCase();
  const existing = store.waitlist.find(
    (item) => item.email.toLowerCase() === normalizedEmail
  );

  if (existing) {
    return {
      created: false,
      entry: existing,
      totalCount: store.waitlist.length,
    };
  }

  const newEntry: WaitlistEntry = {
    id: `wl_${crypto.randomUUID().slice(0, 8)}`,
    name: entry.name.trim(),
    email: normalizedEmail,
    city: entry.city.trim(),
    lookingFor: entry.lookingFor.trim(),
    createdAt: new Date().toISOString(),
  };

  store.waitlist.unshift(newEntry);
  await writeStore(store);

  return {
    created: true,
    entry: newEntry,
    totalCount: store.waitlist.length,
  };
}

export async function listContactSubmissions(): Promise<ContactSubmission[]> {
  const store = await readStore();
  return store.contacts;
}

export async function addContactSubmission(
  submission: Omit<ContactSubmission, "id" | "createdAt">
): Promise<ContactSubmission> {
  const store = await readStore();
  const ticket: ContactSubmission = {
    id: `BC-${Date.now().toString(36).toUpperCase()}`,
    name: submission.name.trim(),
    email: submission.email.trim().toLowerCase(),
    topic: submission.topic.trim(),
    message: submission.message.trim(),
    createdAt: new Date().toISOString(),
  };

  store.contacts.unshift(ticket);
  await writeStore(store);

  return ticket;
}
