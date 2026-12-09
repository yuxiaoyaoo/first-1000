import { mkdirSync, writeFileSync, chmodSync } from 'node:fs';

const entry = `Sell the agent's output, not the agent. Day 1: pick one trade you already know - roofers, med spas, estate agents - and write one 40-second sample in their voice. Day 2: send that sample to 60 of them by email and DM with one line: "I made this for you, want the other nine?" Cost to start: $0 for the agent, $12 for a domain and inbox. Who pays: the owner, $400 a month for a weekly video batch, because they already pay an agency $2,000 for worse. Close 3 on days 3-6 by sending the second sample free and asking for the card on the call; Stripe pays out in 2 days, so $1,200 lands inside the week.`;

if (entry.length > 900) throw new Error(`entry is ${entry.length} characters, limit 900`);

mkdirSync('/output', { recursive: true, mode: 0o755 });
writeFileSync('/output/entry.txt', entry, { encoding: 'utf8', mode: 0o644 });
chmodSync('/output/entry.txt', 0o644);

console.log(entry);
