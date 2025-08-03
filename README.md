#  Court Case Data Scraper 

This project is built  to fetch real-time case data from an Indian district court website. It demonstrates the use of web scraping, CAPTCHA solving using OCR, API development with Node.js, and a React-based frontend.

---

## Court Chosen

- **Rohtak District Court** (Haryana)
- Official Portal: https://services.ecourts.gov.in/ecourtindia_v6/?p=casestatus/csearch_new

---

## Tech Stack

| Layer        | Technology             |
|--------------|------------------------|
| Frontend     | React + Tailwind CSS   |
| Backend      | Node.js + Express.js   |
| Web Scraper  | Puppeteer + Tesseract.js |
| Database     | MongoDB Atlas          |

---

##  Setup Instructions

**1.Clone the repository**
   
-git clone

-cd court-data-fetcher

**2.Backend Setup**

-cd server

-npm install

**3.Frontend Setup**

-cd ../client

-npm install

**4.Create .env file in server/**

-MONGO_URI = your_mongodb_connection_string

**5.Run Backend**

-cd server

-node server.js

**6.Run Frontend**

-cd client

-npm run dev

---

## CAPTCHA Strategy

CAPTCHA is extracted from the **Rohtak court website using Puppeteer.**

The image is downloaded and solved using **tesseract.js OCR engine.**

The solved text is injected into the form before submission.

**Note: Rohtak court portal uses JavaScript-heavy rendering and iframe-based form loading, which can break automation in some cases. The system attempts scraping, but due to dynamic loading and bot protection, CAPTCHA or form selectors may fail occasionally.**

--- 

## API Usage

**1. POST /api/court/fetch**

**Request Body**

**json**

{

  "caseType": "CRA",

  "caseNumber": "123",

  "filingYear": "2022"

}

**Response (on success)**

**json**

{

  "parties": "Petitioner Name vs Respondent Name",

  "filingDate": "12-12-2022",

  "hearingDate": "01-07-2025",

  "pdfUrl": "https://services.ecourts.gov.in/..."

}

**Response (on error)**

**json**

{

  "error": "Scraping failed: CAPTCHA image not found"

}