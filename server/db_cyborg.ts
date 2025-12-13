// Basic type placeholder if module is missing
type CyborgClient = any;

export let cyborgDb: CyborgClient | null = null;

export async function initCyborgDB() {
  try {
    if (!process.env.CYBORGDB_API_KEY) {
      console.warn("CYBORGDB_API_KEY not found.");
    }

    // Dynamic import to prevent crash if package is broken
    const { Client } = await import("cyborgdb");

    cyborgDb = new Client({
      baseUrl: process.env.CYBORG_DB_URL || "http://localhost:8000",
      apiKey: process.env.CYBORGDB_API_KEY,
    });
    console.log("CyborgDB initialized successfully");
  } catch (error) {
    console.warn("Failed to initialize CyborgDB (module might be missing or broken). Connection disabled.", error);
    cyborgDb = null;
  }
}
