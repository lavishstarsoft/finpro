// Run: node scripts/seed-faqs.mjs
// Seeds the faqs collection with default FAQ data

import { MongoClient } from "mongodb";
import * as dotenv from "dotenv";
import { fileURLToPath, pathToFileURL } from "url";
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
      {
        q: "Who is Finpro Consulting Services?",
        a: "Finpro Consulting Services is a Hyderabad-based financial compliance and advisory firm founded in 2016. We specialise in GST, income tax, business registration, accounting, Virtual CFO services, and project finance — serving 500+ businesses across India.",
      },
      {
        q: "Which industries do you serve?",
        a: "We work with businesses across a wide range of sectors including information technology, manufacturing, retail, e-commerce, real estate, healthcare, and startups. If your business operates in India and has compliance obligations, we can help.",
      },
      {
        q: "How do I get started with Finpro?",
        a: "Getting started is simple. Click 'Get Free Consultation' on any page, fill in your details, and one of our experts will call you within 4 business hours. The initial consultation is completely free with no commitment required.",
      },
      {
        q: "Do you serve clients outside Hyderabad?",
        a: "Yes. While we are headquartered in Hyderabad, Telangana, we serve clients across India. All our services can be delivered remotely with the same quality and responsiveness as our local clients receive.",
      },
      {
        q: "What is your typical response time?",
        a: "We respond to all enquiries within 4 business hours. For urgent compliance matters, WhatsApp us directly on +91 98765 43210 and a team member will assist you as soon as possible.",
      },
    ],
  },
  {
    id: "tax", label: "Tax & GST",
    faqs: [
      {
        q: "When is the GST return filing deadline?",
        a: "GSTR-1 is due on the 11th of the following month (monthly filers) or the 13th after the quarter end (quarterly filers). GSTR-3B is due on the 20th of the following month. Annual return GSTR-9 is due by 31st December of the following financial year. Deadlines can change — contact us for the latest schedule.",
      },
      { q: "What is the last date for filing Income Tax Returns (ITR)?", a: "For individuals and HUFs (non-audit cases), the due date is July 31 of the assessment year. For businesses requiring audit, it is October 31. Revised returns can be filed until December 31 of the assessment year." },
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
      {
        q: "How long does it take to register a Private Limited Company?",
        a: "A Private Limited Company can typically be incorporated in 7–10 working days, subject to MCA processing times and document readiness. We manage the entire process — DSC, DIN, name approval, MOA/AOA, and Certificate of Incorporation.",
      },
      {
        q: "What is the minimum capital required to register a company?",
        a: "There is no minimum paid-up capital requirement for a Private Limited Company in India since the Companies Act 2013 amendment. However, authorised capital (on which stamp duty is paid) typically starts at ₹1 lakh.",
      },
      {
        q: "What is the difference between a Private Limited Company and an LLP?",
        a: "A Private Limited Company has shareholders and directors, is better suited for businesses seeking external investment, and has more compliance requirements. An LLP has partners, limited liability protection, fewer annual compliances, and is ideal for professional services firms and small businesses. We help you choose the right structure for your goals.",
      },
      {
        q: "Do I need a physical office address to register a company?",
        a: "Yes, a registered office address in India is mandatory. It can be a residential address at the time of incorporation, provided an NOC from the property owner is available. We can guide you on registered office requirements in Hyderabad and other cities.",
      },
      {
        q: "Can Finpro handle trademark registration?",
        a: "Yes. We assist with trademark searches, application filing, class selection, and status monitoring. A trademark registration provides legal protection for your brand name and logo across India.",
      },
      {
        q: "What is the cost of GST registration?",
        a: "GST registration itself is free on the government portal. Our professional fee for handling the complete registration process — document preparation, application filing, and follow-up — starts from a transparent fixed fee. Contact us for an exact quote.",
      },
    ],
  },
  {
    id: "cfo", label: "Virtual CFO",
    faqs: [
      {
        q: "What does a Virtual CFO do for a business?",
        a: "A Virtual CFO provides the same strategic financial guidance as a full-time Chief Financial Officer — cash flow management, MIS reporting, budgeting, investor relations, and financial planning — without the cost of a full-time hire. Ideal for growing businesses that need senior financial oversight on a flexible basis.",
      },
      {
        q: "When should I hire a Virtual CFO?",
        a: "Consider a Virtual CFO when: your business turnover crosses ₹1 crore and financial decisions are becoming complex; you are preparing for a funding round; you need monthly MIS reports for management decisions; or your current accountant handles only compliance but not strategy.",
      },
      {
        q: "How is a Virtual CFO different from an accountant?",
        a: "An accountant focuses on recording transactions, filing returns, and maintaining books — essential compliance work. A Virtual CFO operates at a higher strategic level: analysing financial performance, guiding business decisions, managing investor relations, and planning for growth. Finpro provides both.",
      },
      {
        q: "What reporting will I receive with the Virtual CFO service?",
        a: "You will receive monthly MIS reports including P&L, balance sheet, cash flow statement, budget vs actual analysis, and key financial KPIs. Reports are customised to your business and delivered in a format your management team can act on immediately.",
      },
      {
        q: "How much does a Virtual CFO cost?",
        a: "Our Virtual CFO service is priced on a monthly retainer basis, scaled to the size and complexity of your business. It is significantly more cost-effective than a full-time CFO hire. Contact us for a customised quote.",
      },
    ],
  },
  {
    id: "accounting", label: "Accounting",
    faqs: [
      {
        q: "What accounting software do you use?",
        a: "We work with Tally ERP, QuickBooks, Zoho Books, and other major platforms. If you already have a preferred software, we adapt to it. If you are starting fresh, we recommend the best fit for your business size and industry.",
      },
      {
        q: "How often will I receive financial reports?",
        a: "Monthly financial statements (P&L and balance sheet) are standard with our bookkeeping packages. Management dashboards and cash flow reports can be provided weekly or fortnightly based on your requirements.",
      },
      {
        q: "Will you handle my payroll as well?",
        a: "Yes. Our accounting packages can include payroll processing — monthly payslip generation, PF/ESI calculations, professional tax, TDS on salary, and year-end Form 16 preparation for your employees.",
      },
      {
        q: "My books are a mess — can you clean them up?",
        a: "Absolutely. Finpro specialises in bookkeeping cleanup and catch-up for businesses that are behind on their accounts. Whether it's one quarter or multiple years, we work systematically to reconstruct accurate records and get you back on track.",
      },
    ],
  },
  {
    id: "finance", label: "Project Finance",
    faqs: [
      {
        q: "What is a project report and why do I need one?",
        a: "A project report (also called a detailed project report or DPR) is a comprehensive document presented to banks, NBFCs, or government bodies when applying for a business loan or grant. It outlines your business plan, market opportunity, technical details, and 5-year financial projections to demonstrate viability and repayment capacity.",
      },
      {
        q: "What is CMA data and why do banks ask for it?",
        a: "CMA (Credit Monitoring Arrangement) data is a standardised financial statement format required by banks for working capital and term loan assessments. It includes historical financials and projected figures in a specific format. Finpro prepares CMA data as part of our loan application support.",
      },
      {
        q: "Which government schemes can Finpro help me apply for?",
        a: "We assist with a range of central and state government schemes including CGTMSE (collateral-free loans), Pradhan Mantri Mudra Yojana, Startup India recognition, MSME Udyam registration, and various Telangana state incentive schemes. Eligibility varies — contact us to assess which schemes apply to your business.",
      },
      {
        q: "How long does it take to prepare a project report?",
        a: "A standard project report for a bank loan takes 5–7 working days, subject to information availability from your end. For complex infrastructure or manufacturing projects, allow 10–15 working days. We work to your loan application deadline.",
      },
      {
        q: "Can you help if my loan was rejected?",
        a: "Yes. We conduct a review of the rejection reason, revise the project report or CMA data accordingly, and help you reapply with a stronger application — either to the same bank or an alternative lender.",
      },
    ],
  },
];

export { categories };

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

const isDirectRun = import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  seed().catch(console.error);
}
