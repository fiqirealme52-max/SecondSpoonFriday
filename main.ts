// One line of Friday-deploy pain: the small domestic rituals that
// quietly admit the weekend already belongs to production.
import { mkdirSync, writeFileSync } from 'node:fs';

// Setup first (the preparations), punchline last (who sleeps closer).
const setup = "Friday deploy ritual: cat fed early, laptop charger by the bed, ";
const punchline = "and my partner already knows she'll be second spoon tonight.";
const line = setup + punchline;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
