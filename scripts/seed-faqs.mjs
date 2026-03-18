// Run: node scripts/seed-faqs.mjs
// Seeds the faqs collection with default FAQ data

import { MongoClient } from "mongodb";
import * as dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, "../.env.local") });

const uri = process.env.MONGODB_URI;
if (!uri) { console.error("MONGODB_URI not set"); process.exit(1); }

const categories = [
  {
    id: "general", label: "General",
    faqs: [
      { q: "Who is Finpro Consulting & Outsourcing?", a: "Finpro is a Hyderabad-based financial compliance firm founded in 2016. We offer end-to-end services covering income tax, GST, ROC compliance, business registration, virtual CFO, bookkeeping, and project finance — all under one roof for 500+ businesses across India." },
      { q: "Which industries do you serve?", a: "We serve clients across IT & software, manufacturing, real estate, healthcare, retail, e-commerce, hospitality, education, and more. Our services are tailored to your industry's specific compliance needs." },
      { q: "How do I get started with Finpro?", a: "Simply book a free consultation through our website or call us directly. Our experts will assess your requirements and recommend exactly the services you need — with transparent pricing and no obligation." },
      { q: "Do you serve clients outside Hyderabad?", a: "Yes. While we are based in Hyderabad, we serve clients across Telangana, Andhra Pradesh, and other states remotely. All our services are fully accessible via digital communication, cloud-based document sharing, and video consultations." },
      { q: "What is your typical response time?", a: "We respond to all queries within 4 business hours. For urgent compliance matters, we offer priority support with same-day response." },
    ],
  },
  {
    id: "tax", label: "Tax & GST",
    faqs: [
      { q: "What is the last date for filing Income Tax Returns (ITR)?", a: "For individuals and HUFs (non-audit cases), the due date is July 31 of the assessment year. For businesses requiring audit, it is October 31. Revised returns can be filed until December 31 of the assessment year." },
      { q: "Who is required to file a GST return?", a: "Any business registered under GST must file returns. Regular taxpayers file GSTR-1 (outward supplies) and GSTR-3B (summary return) monthly or quarterly, plus GSTR-9 (annual return) once a year. Composition dealers file GSTR-4 annually." },
      { q: "What documents are needed for GST registration?", a: "You need: PAN card, Aadhaar card of proprietor/directors, proof of business address (electricity bill / rent agreement), bank account statement or cancelled cheque, business incorporation certificate (if applicable), and a passport-size photo." },
      { q: "What is the penalty for late GST filing?", a: "Late fee for GSTR-3B is ₹50 per day (₹20 for nil returns), up to a maximum of ₹5,000. In addition, interest at 18% per annum applies on the outstanding tax liability from the due date." },
      { q: "What is TDS and who deducts it?", a: "TDS (Tax Deducted at Source) is income tax deducted at the time of payment by the payer. Employers deduct TDS on salaries; businesses deduct TDS on contractor payments, rent, professional fees, etc. TDS returns must be filed quarterly." },
      { q: "What is the difference between the Old and New Tax Regime?", a: "The Old Regime allows deductions (80C, HRA, LTA, etc.) with higher slab rates. The New Regime (default from AY 2024-25) offers lower slab rates but without most exemptions. The optimal regime depends on your income level and investment profile — we help you compare both." },
      { q: "What is GSTR-9 and who needs to file it?", a: "GSTR-9 is the GST Annual Return, consolidating all monthly/quarterly GSTR-1 and GSTR-3B filings for a financial year. It is mandatory for regular taxpayers with turnover above ₹2 crore. GSTR-9C (reconciliation statement) is required for taxpayers with turnover above ₹5 crore." },
    ],
  },
  {
    id: "registration", label: "Business Registration",
    faqs: [
      { q: "What is the difference between a Private Limited Company and an LLP?", a: "A Pvt Ltd company is a separate legal entity with shareholders and limited liability, suitable for businesses seeking investment. An LLP (Limited Liability Partnership) combines partnership flexibility with limited liability, has lower compliance requirements, and is ideal for professionals and service businesses." },
      { q: "How long does Pvt Ltd incorporation take?", a: "Typically 7–10 working days after all documents are submitted, subject to MCA processing. The process includes DIN allotment, name reservation, SPICe+ filing, and Certificate of Incorporation." },
      { q: "What is a One Person Company (OPC)?", a: "An OPC is a company with a single member (director and shareholder). It offers limited liability to a solo founder without needing co-founders. Since the 2020 Companies Act amendment, NRIs can also form OPCs." },
      { q: "Is GST registration mandatory for all businesses?", a: "GST registration is mandatory if your annual turnover exceeds ₹40 lakh (₹20 lakh for service providers, ₹10 lakh for special category states). It is also mandatory for e-commerce sellers, inter-state supply businesses, and those making taxable supplies regardless of turnover." },
      { q: "What is MSME / Udyam Registration and its benefits?", a: "Udyam Registration (formerly MSME registration) classifies your business as Micro, Small, or Medium. Benefits include: priority sector lending access, lower loan interest rates, protection against delayed payments (Section 43B(h)), government scheme eligibility, and preference in government tenders." },
      { q: "What is an Import Export Code (IEC) and when do I need one?", a: "IEC is a 10-digit code issued by DGFT, mandatory for any business importing or exporting goods and services. It is a one-time registration with no renewal required and is typically processed within 1–2 working days." },
    ],
  },
  {
    id: "cfo", label: "Virtual CFO",
    faqs: [
      { q: "Who needs a Virtual CFO?", a: "Startups, SMEs, and growing businesses (typically ₹1 Cr+ turnover) who need CFO-level financial insight — but cannot justify the cost of a full-time CFO. Virtual CFO services are also ideal for founders who want investor-ready financials or need help with fundraising." },
      { q: "What is included in MIS Reporting?", a: "Monthly MIS (Management Information System) reports include: Profit & Loss statement, Balance Sheet, Cash Flow statement, Budget vs Actual analysis, key business KPIs (receivables, payables, margins), and custom reports tailored to your business." },
      { q: "How is a Virtual CFO different from a regular accountant?", a: "An accountant handles recording and compliance. A CFO provides financial strategy — cash flow planning, fundraising preparation, profitability analysis, cost optimisation, and business advisory. A Virtual CFO delivers CFO-level strategic input at a fraction of the full-time cost." },
      { q: "Can a Virtual CFO help with investor due diligence?", a: "Yes. We prepare investor-ready financials, data room documentation, financial projections (3–5 year P&L, balance sheet, cash flow), valuation support, and assist with the due diligence process during funding rounds." },
      { q: "What tools do you use for Virtual CFO services?", a: "We work with Tally Prime, Zoho Books, QuickBooks, Excel/Google Sheets for MIS, and can adapt to your existing stack. All data is shared securely through cloud-based platforms." },
    ],
  },
  {
    id: "accounting", label: "Accounting",
    faqs: [
      { q: "Which accounting software do you work with?", a: "We work with Tally ERP 9, Tally Prime, Zoho Books, QuickBooks Online, and Busy Accounting. We can onboard to your existing setup or recommend the best fit based on your business size and needs." },
      { q: "Is monthly bookkeeping mandatory for companies?", a: "Yes. The Companies Act, 2013 requires every company to maintain proper books of accounts. GST law also requires monthly reconciliation of accounts with GST returns. Proper bookkeeping also helps avoid scrutiny during IT assessments." },
      { q: "What is bank reconciliation and why is it important?", a: "Bank reconciliation is the process of matching your book entries with your bank statement to identify discrepancies. It ensures accuracy of your financial records, detects errors or fraud, and is required for statutory audits and tax assessments." },
      { q: "What financial statements do you prepare?", a: "We prepare all statutory financial statements as per Schedule III of the Companies Act: Profit & Loss Account, Balance Sheet, Cash Flow Statement, Notes to Accounts, and Statement of Changes in Equity (for companies)." },
    ],
  },
  {
    id: "finance", label: "Project Finance",
    faqs: [
      { q: "What is a Project Report and why do banks require it?", a: "A project report is a comprehensive document that presents your business plan, projected financials (P&L, balance sheet, cash flow), market analysis, and repayment capacity to a bank. Banks require it to assess the viability of your project before sanctioning loans." },
      { q: "What is CMA Data?", a: "CMA (Credit Monitoring Arrangement) data is a standardised financial report required by banks for working capital and term loan assessments. It includes historical financials, projected financials, and ratio analysis in a banker-prescribed format." },
      { q: "Can you help with MUDRA Loan applications?", a: "Yes. We prepare the project report, financial projections, and application documentation for MUDRA loans under Shishu (up to ₹50,000), Kishore (₹50,000–₹5 lakh), and Tarun (₹5–₹10 lakh) categories." },
      { q: "What government subsidies can you help apply for?", a: "We assist with Telangana and AP state industrial subsidies, T-IDEA scheme, MSME Cluster Development Programme, PLI (Production Linked Incentive) schemes, Startup India recognition, and various SIDBI and NABARD-linked schemes." },
      { q: "How long does it take to prepare a project report?", a: "A standard project report takes 3–5 working days after receiving your business details and financial inputs. Complex reports for large loans or subsidy applications may take 7–10 working days." },
    ],
  },
];

async function seed() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();

  const existing = await db.collection("faqs").countDocuments();
  if (existing > 0) {
    console.log(`⚠️  FAQs collection already has ${existing} items. Skipping seed.`);
    console.log("   To reseed, drop the collection first: db.faqs.drop()");
    await client.close();
    return;
  }

  const docs = [];
  let order = 0;
  for (const cat of categories) {
    for (const faq of cat.faqs) {
      docs.push({
        category: cat.label,
        question: faq.q,
        answer: faq.a,
        order: order++,
        createdAt: new Date(),
      });
    }
  }

  const result = await db.collection("faqs").insertMany(docs);
  console.log(`✅ Seeded ${result.insertedCount} FAQs across ${categories.length} categories.`);
  await client.close();
}

seed().catch(console.error);
