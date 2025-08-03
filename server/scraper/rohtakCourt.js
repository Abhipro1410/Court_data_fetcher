const puppeteer = require("puppeteer");
const tesseract = require("tesseract.js");
const fs = require("fs");
const path = require("path");

module.exports = async function scrapeRohtakCourt(caseType, caseNumber, filingYear) {
  let browser;
  try {
    console.log("🌐 Launching browser...");
    browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();

    const mainUrl = "https://services.ecourts.gov.in/ecourtindia_v6/?p=casestatus/csearch_new";
    await page.goto(mainUrl, { waitUntil: "networkidle0", timeout: 60000 });

    console.log("✅ Page loaded. Filling form...");

    // Wait for required selectors
    await page.waitForSelector("#stateSelection", { timeout: 15000 });

    // Fill the form
    await page.select("#stateSelection", "6"); // Haryana
    await page.waitForSelector("#districtSelection", { timeout: 5000 });
    await page.select("#districtSelection", "3"); // Rohtak

    await page.waitForSelector("#court_complex", { timeout: 5000 });
    await page.select("#court_complex", "-1"); // All complexes

    await page.waitForSelector("#caseType", { timeout: 5000 });
    await page.select("#caseType", caseType);

    await page.type("#caseNumber", caseNumber);
    await page.type("#filingYear", filingYear);

    const captchaPath = path.join(__dirname, "captcha.png");
    const captchaSelector = "#captcha_image";

    await page.waitForSelector(captchaSelector, { timeout: 15000 });
    const captchaElement = await page.$(captchaSelector);
    await captchaElement.screenshot({ path: captchaPath });

    const {
      data: { text: rawText }
    } = await tesseract.recognize(captchaPath, "eng");
    const captchaText = rawText.replace(/\s/g, "").trim();
    console.log("🤖 CAPTCHA Solved:", captchaText);

    await page.type("#captcha_code", captchaText);

    console.log("📨 Submitting form...");
    await Promise.all([
      page.waitForNavigation({ waitUntil: "networkidle0", timeout: 60000 }),
      page.click("#submit")
    ]);

    console.log("✅ Response received. Scraping...");

    const getTextByLabel = async (label) => {
      const el = await page.$x(`//td[contains(text(), "${label}")]/following-sibling::td[1]`);
      if (el.length > 0) return (await page.evaluate((td) => td.innerText.trim(), el[0])) || "";
      return "";
    };

    const petitioner = await getTextByLabel("Petitioner");
    const respondent = await getTextByLabel("Respondent");
    const filingDate = await getTextByLabel("Filing Number");
    const hearingDate = await getTextByLabel("Next Hearing Date");

    const pdfLinkElement = await page.$('a[href$=".pdf"]');
    const pdfUrl = pdfLinkElement ? await page.evaluate(el => el.href, pdfLinkElement) : "";

    if (!petitioner && !respondent) {
      throw new Error("No case found. Try different input.");
    }

    return {
      parties: `${petitioner} vs ${respondent}`,
      filingDate,
      hearingDate,
      pdfUrl
    };
  } catch (err) {
    console.error("❌ Rohtak Scraping Failed:", err.message);
    throw new Error("Scraping failed: " + err.message);
  } finally {
    if (browser) await browser.close();
  }
};
