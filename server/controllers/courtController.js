const scrapeRohtakCourt = require("../scraper/rohtakCourt");

exports.fetchCourtData = async (req, res, next) => {
  try {
    const { caseType, caseNumber, filingYear } = req.body;

    if (!caseType || !caseNumber || !filingYear) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const result = await scrapeRohtakCourt(caseType, caseNumber, filingYear);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
