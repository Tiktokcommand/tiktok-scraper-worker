import { chromium } from "playwright";
import fetch from "node-fetch";

const API_URL = "https://tiktok-hubbub.lovable.app/api/ingest";

async function scrapeProfile(profileLink) {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();

  await page.goto(profileLink, { waitUntil: "networkidle" });

  const data = await page.evaluate(() => {
    return {
      followers: 0,
      likes: 0
    };
  });

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      profileLink,
      ...data
    })
  });

  await browser.close();
}

async function run() {

  const profiles = [
    "https://www.tiktok.com/@example"
  ];

  while(true){

    for(const profile of profiles){

      console.log("Scraping:", profile);

      await scrapeProfile(profile);

    }

    await new Promise(r => setTimeout(r, 5000));

  }

}

run();
