import { Client } from "cyborgdb";

console.log("Client imported successfully:", !!Client);
try {
    const client = new Client({ baseUrl: "http://localhost", apiKey: "test" });
    console.log("Client instantiated");
} catch (e) {
    console.error("Client instantiation failed", e);
}
