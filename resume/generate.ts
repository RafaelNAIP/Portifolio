/** `npm run resume`: prints both resumes into public/, where the site serves them. Commit the PDFs. */
import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { locales } from "../content";
import { links } from "../content/data";
import { resumeHtml } from "./html";

async function main() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const locale of locales) {
      await page.setContent(resumeHtml(locale), { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      const path = fileURLToPath(new URL(`../public${links.resume[locale]}`, import.meta.url));
      await page.pdf({ path, preferCSSPageSize: true, printBackground: true, tagged: true });
      console.log(path);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
