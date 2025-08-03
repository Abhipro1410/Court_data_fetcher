const mongoose = require("mongoose");

const CaseQuerySchema = new mongoose.Schema({
  caseType: String,
  caseNumber: String,
  filingYear: String,
  rawHtml: String,
  parties: String,
  filingDate: String,
  hearingDate: String,
  pdfUrl: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("CaseQuery", CaseQuerySchema);
