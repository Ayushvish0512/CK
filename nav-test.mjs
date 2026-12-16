import { chromium } from "playwright-core";

const BASE = "http://localhost:4173";
const exe = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const browser = await chromium.launch({ executablePath: exe, headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE ERR:", m.text()); });
page.on("pageerror", (e) => console.log("PAGE ERROR:", e.message));

async function probe(label) {
  const d = await page.evaluate(() => ({
    url: location.pathname + location.hash,
    scrollY: Math.round(window.scrollY),
  }));
  console.log(`${label}: url=${d.url} scrollY=${d.scrollY}`);
  return d;
}
async function sectionTop(id) {
  return page.evaluate((i) => {
    const el = document.getElementById(i);
    return el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : null;
  }, id);
}

// 1. Same-page hash clicks
await page.goto(BASE + "/homepage", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
for (const [label, id] of [["What I Do","what-i-do"],["Impact","impact"],["About","about"],["Projects","/projects"],["Contact","contact"]]) {
  const top = await sectionTop(id);
  await page.getByRole("link", { name: label, exact: true }).first().click();
  await page.waitForTimeout(1200); // smooth-ish settle
  const d = await probe(`click ${label} (sectionAbsTop=${top})`);
  console.log(`  -> ${Math.abs(d.scrollY - top) < 120 ? "OK near section" : "FAIL not at section (diff=" + Math.abs(d.scrollY-top) + ")"}`);
}

// 2. Direct load with hash
await page.goto(BASE + "/homepage#impact", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
console.log("direct /homepage#impact (sectionAbsTop=" + (await sectionTop("impact")) + "):");
await probe("  direct load");

// 3. Cross-page: /contact -> nav What I Do
await page.goto(BASE + "/contact", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
await page.getByRole("link", { name: "What I Do", exact: true }).first().click();
await page.waitForTimeout(1500);
console.log("cross-page What I Do (sectionAbsTop=" + (await sectionTop("what-i-do")) + "):");
await probe("  cross-page");

// 4. /projects route
await page.goto(BASE + "/projects", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const projText = await page.evaluate(() => document.body.innerText.slice(0, 120).replace(/\n/g, " | "));
console.log("GET /projects ->", projText);

// 5. Mobile menu
const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mob.goto(BASE + "/homepage", { waitUntil: "networkidle" });
await mob.waitForTimeout(800);
await mob.getByRole("button", { name: "Toggle navigation" }).click();
await mob.waitForTimeout(400);
const vis = await mob.evaluate(() => {
  const links = [...document.querySelectorAll("header nav a, header a")].filter(a => a.offsetParent !== null);
  return links.map(a => a.textContent.trim()).join(", ");
});
console.log("mobile menu after toggle, visible header links:", vis || "(none)");

await browser.close();
console.log("DONE");
