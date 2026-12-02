// ============================================================
//  index.js  -  Backdated commits script (koi npm package nahi chahiye)
//  Chalane ka tareeqa:   node index.js
// ============================================================

const { execFileSync } = require("child_process");
const fs = require("fs");

// ---------------- SETTINGS (yahan se badlein) ----------------
const DAYS = 30;            // kitne din pichay tak commits banane hain
const MIN_PER_DAY = 0;      // ek din mein kam az kam commits
const MAX_PER_DAY = 3;      // ek din mein zyada se zyada commits
const SKIP_WEEKENDS = false; // true karein to Sat/Sun skip ho jayenge
const FILE_NAME = "log.txt"; // is file mein har commit par line add hogi
const PUSH_AT_END = true;   // true = end mein GitHub par push bhi kare
// -------------------------------------------------------------

// git command chalane ka helper
function git(args, extraEnv = {}) {
  return execFileSync("git", args, {
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
  });
}

// git command ka output wapas lene ka helper
function gitOut(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ---------- Pehle checks ----------
try {
  gitOut(["rev-parse", "--is-inside-work-tree"]);
} catch {
  console.error("Error: ye folder git repository nahi hai. Pehle `git init` chalayein.");
  process.exit(1);
}

let email = "";
try {
  email = gitOut(["config", "user.email"]);
} catch {}
if (!email) {
  console.error('Error: git email set nahi hai. Chalayein: git config user.email "apni-github-email"');
  process.exit(1);
}

const branch = gitOut(["rev-parse", "--abbrev-ref", "HEAD"]);
console.log(`Email : ${email}`);
console.log(`Branch: ${branch}`);
console.log("(Email GitHub account se linked honi chahiye, warna graph mein commits nahi dikhenge)\n");

// ---------- Commits banana ----------
let total = 0;

for (let i = DAYS; i >= 0; i--) {
  const day = new Date();
  day.setDate(day.getDate() - i);

  if (SKIP_WEEKENDS && (day.getDay() === 0 || day.getDay() === 6)) continue;

  const count = randomInt(MIN_PER_DAY, MAX_PER_DAY);

  for (let j = 0; j < count; j++) {
    const when = new Date(day);
    when.setHours(9 + j * 2, randomInt(0, 59), randomInt(0, 59), 0);
    const iso = when.toISOString();

    fs.appendFileSync(FILE_NAME, `Commit at ${iso}\n`);

    git(["add", FILE_NAME]);
    git(["commit", "-m", `Update ${iso}`], {
      GIT_AUTHOR_DATE: iso,
      GIT_COMMITTER_DATE: iso,
    });

    total++;
  }
}

console.log(`\nTotal ${total} commits ban gaye.`);

// ---------- Push ----------
if (PUSH_AT_END && total > 0) {
  console.log("GitHub par push ho raha hai...");
  try {
    git(["push", "origin", "HEAD"]);
    console.log("Push ho gaya. Graph update hone mein kuch minute lag sakte hain.");
  } catch {
    console.error("\nPush fail hua. Ye try karein:");
    console.error(`  git pull origin ${branch} --rebase`);
    console.error("  git push origin HEAD");
  }
}