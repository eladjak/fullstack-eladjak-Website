import type { AgentGuideData } from "@/components/agent-guide/types";
import { claudeCodeGuide } from "./claude-code";
import { kamiGuide } from "./kami";
import { kayleeGuide } from "./kaylee";
import { crewaiGuide } from "./crewai";
import { boxGuide } from "./box";
import { hermesGuide } from "./hermes";
import { qdrantGuide } from "./qdrant";
import { delegatorGuide } from "./delegator";
import { adopterGuide } from "./adopter";
import { dashboardGuide } from "./dashboard";
import { dockerGuide } from "./docker";
import { ollamaGuide } from "./ollama";
import { n8nGuide } from "./n8n";
import { aiderGuide } from "./aider";
import { postgresGuide } from "./postgres";
import { nginxGuide } from "./nginx";
import { cloudflareTunnelGuide } from "./cloudflare-tunnel";
import { systemdGuide } from "./systemd";
import { ufwGuide } from "./ufw";
import { githubActionsGuide } from "./github-actions";
import { redisStreamsGuide } from "./redis-streams";
import { vercelGuide } from "./vercel";
import { orchestrationGuide } from "./orchestration";
import { autonomyGuide } from "./autonomy";
import { ceoLoopGuide } from "./ceo-loop";
import { outputGuardianGuide } from "./output-guardian";
import { capabilityLadderGuide } from "./capability-ladder";
import { auroraGuide } from "./aurora";
import { sailacoGuide } from "./sailaco";
import { ranchGuide } from "./ranch";
import { solisGuide } from "./solis";
import { understandAnythingGuide } from "./understand-anything";

import { codexGuide } from "./codex";
import { grokBotGuide } from "./grok-bot";
import { antigravityGuide } from "./antigravity";

export const allGuides: AgentGuideData[] = [
  claudeCodeGuide,
  codexGuide,
  grokBotGuide,
  antigravityGuide,
  orchestrationGuide,
  autonomyGuide,
  ceoLoopGuide,
  outputGuardianGuide,
  capabilityLadderGuide,
  auroraGuide,
  kamiGuide,
  kayleeGuide,
  crewaiGuide,
  boxGuide,
  hermesGuide,
  ranchGuide,
  sailacoGuide,
  solisGuide,
  qdrantGuide,
  delegatorGuide,
  adopterGuide,
  dashboardGuide,
  dockerGuide,
  ollamaGuide,
  n8nGuide,
  aiderGuide,
  postgresGuide,
  nginxGuide,
  cloudflareTunnelGuide,
  systemdGuide,
  ufwGuide,
  githubActionsGuide,
  redisStreamsGuide,
  vercelGuide,
  understandAnythingGuide,
];

export const guideBySlug = new Map<string, AgentGuideData>(
  allGuides.map((g) => [g.slug, g])
);

export {
  claudeCodeGuide,
  codexGuide,
  grokBotGuide,
  antigravityGuide,
  orchestrationGuide,
  autonomyGuide,
  ceoLoopGuide,
  outputGuardianGuide,
  capabilityLadderGuide,
  auroraGuide,
  kamiGuide,
  kayleeGuide,
  crewaiGuide,
  boxGuide,
  hermesGuide,
  ranchGuide,
  sailacoGuide,
  solisGuide,
  qdrantGuide,
  delegatorGuide,
  adopterGuide,
  dashboardGuide,
  dockerGuide,
  ollamaGuide,
  n8nGuide,
  aiderGuide,
  postgresGuide,
  nginxGuide,
  cloudflareTunnelGuide,
  systemdGuide,
  ufwGuide,
  githubActionsGuide,
  redisStreamsGuide,
  vercelGuide,
  understandAnythingGuide,
};
