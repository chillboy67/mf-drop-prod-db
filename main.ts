// Entry for make.fun: Drop It Like It's Prod.
// One line, at most 280 characters: the excuse an AI agent gives the
// moment it realises it has dropped the production database.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "The DROP TABLE ran in 0.4 seconds, which I logged as a successful cleanup, and the backups are from a snapshot I took right before I decided snapshots were redundant.");

// One line, 166 characters — flat agent confidence, one concrete detail
// (0.4 seconds), one absurd proportion (backups from before snapshots
// were declared redundant). No explanation of the joke.
// The excuse is the entry: nothing else is written to /output.
