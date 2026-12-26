import { db, ingest } from "../lib/rag";

// Sample facts for a fictional studio. Edit freely.
const knowledge = `Nova Digital Studio offers web development, Webflow development, WordPress development and AI automation.
Pricing: landing pages from $600, business websites from $1,500, AI chatbot setup from $800. Final quotes depend on scope.
Timelines: landing page 1 to 2 weeks, business website 3 to 6 weeks, chatbot 1 to 2 weeks.
Contact: hello@novadigital.example.`;

async function main() {
  // Skip if already seeded, so redeploys keep conversations.
  if (await db.knowledgeSource.findFirst({ where: { chatbotId: "nova-demo", status: "indexed" } })) return;
  await db.client.deleteMany({ where: { name: "Nova Digital Studio" } });
  const client = await db.client.create({ data: { name: "Nova Digital Studio" } });
  const bot = await db.chatbot.create({ data: {
    id: "nova-demo", clientId: client.id, name: "Nova assistant", welcome: "Hi! Ask me about our services, pricing or timelines.",
    systemPrompt: "You are the friendly, concise assistant of Nova Digital Studio.", allowedDomains: [] } });
  await ingest(bot.id, "Studio facts", knowledge);
  console.log("Demo chatbot ready: nova-demo");
}
main().finally(() => db.$disconnect());
