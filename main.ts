import { mkdirSync, writeFileSync } from "node:fs";

const placard =
  "Autonomous floor-cleaning disc (2026), released each morning to patrol the dwelling, where it ate charging cables, mounted rugs it could not descend, and was retrieved daily, beeping, from beneath the sofa by the people it served.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", placard, "utf8");
