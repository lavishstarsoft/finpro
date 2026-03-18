export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tag: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  content: { heading?: string; body: string }[];
  related: string[];
};

export const categories = [
  "All",
  "GST & Indirect Tax",
  "Income Tax",
  "Business Registration",
  "Virtual CFO",
  "Compliance",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "new-tax-regime-vs-old-tax-regime-2024",
    title: "New Tax Regime vs Old Tax Regime: Which is Better for You in 2024–25?",
    excerpt: "Budget 2023 made the New Tax Regime the default for individuals. But is it always better? We break down both regimes with real examples to help you decide.",
    category: "Income Tax",
    tag: "Tax Planning",
    date: "March 10, 2025",
    readTime: "7 min read",
    author: "CA Priya Sharma",
    authorRole: "Senior Tax Advisor",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop",
    content: [
      { body: "Starting from AY 2024-25, the New Income Tax Regime became the default for individuals and HUFs. This means if you don't actively opt for the Old Regime, your employer will deduct TDS under the New Regime. But which one actually saves you more money? The answer isn't the same for everyone." },
      { heading: "The New Tax Regime — Slab Rates", body: "The New Regime offers lower slab rates but removes most exemptions and deductions. Income up to ₹3 lakh — Nil. ₹3–6 lakh — 5%. ₹6–9 lakh — 10%. ₹9–12 lakh — 15%. ₹12–15 lakh — 20%. Above ₹15 lakh — 30%. With the Section 87A rebate, effective tax is zero up to ₹7 lakh income." },
      { heading: "The Old Tax Regime — What You Keep", body: "The Old Regime allows a wide range of deductions: Section 80C (up to ₹1.5 lakh for PPF, ELSS, LIC, etc.), HRA exemption, LTA, standard deduction of ₹50,000, Section 80D for health insurance, home loan interest under Section 24(b), and more. If you fully utilise these, the Old Regime may save significantly more tax." },
      { heading: "When the New Regime Wins", body: "The New Regime is better when your total deductions (80C + HRA + others) are less than approximately ₹3.75 lakh for someone earning ₹15 lakh. It also benefits younger professionals who haven't started tax-saving investments yet, and those with low HRA (because they own a house or work remotely)." },
      { heading: "When the Old Regime Wins", body: "If you have a home loan and claim interest deduction under Section 24(b), pay high rent and get HRA, maximise Section 80C investments, and have health insurance deductions — the Old Regime often results in lower tax, especially at income levels between ₹10–20 lakh." },
      { heading: "A Practical Example", body: "For an employee earning ₹15 lakh gross with ₹1.5L (80C) + ₹60K (80D) + ₹1.2L (HRA) + ₹50K (standard deduction) — total deductions of ₹3.8 lakh — Old Regime tax: ≈₹1.56 lakh. New Regime tax: ≈₹1.50 lakh. Difference: minimal. But add a home loan interest claim of ₹2 lakh, and Old Regime saves ₹60,000 more." },
      { heading: "Our Recommendation", body: "Do not assume the New Regime is always better just because it's the default. Ask your CA to run a regime-comparison calculation based on your actual income, investments, and deductions before the start of each financial year. At Finpro, we do this for 300+ salaried clients every April." },
    ],
    related: ["gst-annual-return-gstr9-filing-guide", "section-43b-msme-payment-rules", "budget-2024-key-tax-changes"],
  },
  {
    slug: "gst-annual-return-gstr9-filing-guide",
    title: "GSTR-9 Filing Guide for FY 2023-24: What Every Business Must Know",
    excerpt: "GSTR-9 (GST Annual Return) is due for every regular taxpayer above ₹2 crore turnover. Here's a complete step-by-step guide including common mistakes to avoid.",
    category: "GST & Indirect Tax",
    tag: "GST Filing",
    date: "February 28, 2025",
    readTime: "8 min read",
    author: "CA Arjun Reddy",
    authorRole: "GST Specialist",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    content: [
      { body: "GSTR-9 is the annual GST return that consolidates all your monthly/quarterly GSTR-1 and GSTR-3B filings for a financial year. For FY 2023-24, it is mandatory for regular taxpayers with annual turnover above ₹2 crore. The due date is December 31, 2024." },
      { heading: "Who Needs to File GSTR-9?", body: "Regular GST-registered taxpayers with annual aggregate turnover exceeding ₹2 crore must file GSTR-9. Businesses below ₹2 crore are exempt but may file voluntarily. Composition scheme dealers file GSTR-9A instead. Input Service Distributors, TDS/TCS deductors file separate returns." },
      { heading: "GSTR-9C — Who Needs It?", body: "GSTR-9C is a reconciliation statement required for taxpayers with annual turnover above ₹5 crore. It reconciles the figures in your GSTR-9 with your audited financial statements. From FY 2020-21, self-certification by the taxpayer is allowed instead of mandatory CA certification." },
      { heading: "Key Tables in GSTR-9", body: "Table 4: Details of outward supplies (taxable, exempt, zero-rated). Table 6: Details of ITC availed during the year. Table 7: ITC reversed during the year. Table 8: Reconciliation of ITC as per returns vs GSTR-2B. Table 9: Tax paid as declared in returns." },
      { heading: "Common Mistakes to Avoid", body: "1. Not reconciling GSTR-1 vs GSTR-3B before filing. 2. Missing ITC reversals claimed during the year. 3. Incorrect HSN/SAC summary — mandatory above ₹5 crore. 4. Not accounting for amendments and credit notes filed in subsequent periods. 5. Skipping Table 8 reconciliation." },
      { heading: "Step-by-Step Filing Process", body: "Step 1: Reconcile GSTR-1 and GSTR-3B for all 12 months. Step 2: Match ITC as per books vs GSTR-2B. Step 3: Compile HSN-wise outward supply summary. Step 4: Log in to GST portal → Returns → Annual Return → GSTR-9. Step 5: Preview draft → compute liability → file with DSC or EVC." },
    ],
    related: ["new-tax-regime-vs-old-tax-regime-2024", "gst-itc-common-mistakes", "section-43b-msme-payment-rules"],
  },
  {
    slug: "how-to-register-private-limited-company-india",
    title: "How to Register a Private Limited Company in India: Step-by-Step (2025)",
    excerpt: "Thinking of incorporating a Pvt Ltd company? Here's a complete step-by-step guide covering DSC, DIN, name reservation, SPICe+ filing, and Certificate of Incorporation.",
    category: "Business Registration",
    tag: "Company Registration",
    date: "February 15, 2025",
    readTime: "9 min read",
    author: "CS Neha Kulkarni",
    authorRole: "Company Secretary",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop",
    content: [
      { body: "A Private Limited Company is the most popular business structure in India for startups and growing businesses — offering limited liability, easy fundraising, and a professional identity. Here's the complete process for 2025 incorporating under the Companies Act, 2013." },
      { heading: "Step 1: Obtain Digital Signature Certificate (DSC)", body: "All proposed directors must obtain a Class 3 DSC from a licensed Certifying Authority. This is required to digitally sign MCA forms. You'll need: PAN card, Aadhaar, passport-size photo, email ID, and phone number. DSC is issued within 1–2 working days." },
      { heading: "Step 2: Apply for Director Identification Number (DIN)", body: "DIN is allotted through the SPICe+ form itself. Proposed directors who don't already have a DIN will receive one upon SPICe+ approval. Existing DIN holders simply provide their DIN." },
      { heading: "Step 3: Name Reservation via RUN or SPICe+", body: "You can reserve a company name via the RUN service on the MCA portal, or directly include your preferred name in SPICe+ Part A. Name must end with 'Private Limited'. Approval takes 1–3 working days." },
      { heading: "Step 4: File SPICe+", body: "SPICe+ is a single integrated form covering: company incorporation, DIN allotment, PAN/TAN, GST registration, EPFO/ESIC registration, and bank account opening. Attach MOA, AOA, address proof, ID proofs, and director declarations." },
      { heading: "Step 5: Certificate of Incorporation", body: "Once ROC approves the SPICe+ filing, the Certificate of Incorporation (CoI) is issued — typically within 7–10 working days. The CoI includes your CIN, date of incorporation, and PAN. Your company legally exists from this date." },
      { heading: "Post-Incorporation Compliance", body: "Within 30 days: Open a current bank account and deposit the subscribed share capital. Within 180 days: File INC-20A (Declaration of Commencement of Business). Annual compliance: File AOC-4 and MGT-7 every year." },
    ],
    related: ["msme-registration-benefits", "virtual-cfo-does-your-startup-need-one", "gst-annual-return-gstr9-filing-guide"],
  },
  {
    slug: "virtual-cfo-does-your-startup-need-one",
    title: "What is a Virtual CFO and Does Your Startup Need One?",
    excerpt: "A Virtual CFO gives you CFO-level financial intelligence at a fraction of the full-time cost. Here's what they do, who needs one, and how to evaluate if it's right for you.",
    category: "Virtual CFO",
    tag: "Financial Strategy",
    date: "January 30, 2025",
    readTime: "6 min read",
    author: "CA Priya Sharma",
    authorRole: "Senior Tax Advisor",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    content: [
      { body: "As your business grows past ₹1 crore in turnover, the financial decisions get harder. A full-time CFO costs ₹30–50 lakh per year. A Virtual CFO delivers the same strategic financial guidance at ₹1.5–5 lakh per year." },
      { heading: "What Does a Virtual CFO Actually Do?", body: "A Virtual CFO provides: Monthly MIS reports with P&L, cash flow, and KPIs. Budgeting and forecasting. Cash flow management. Financial strategy — pricing decisions, cost reduction, profitability improvement. Fundraising support — investor-ready financials, projections, due diligence." },
      { heading: "Who Needs a Virtual CFO?", body: "Your startup likely needs a Virtual CFO if: You're scaling beyond ₹1–2 crore annual revenue. You're planning to raise funding. You don't have visibility into your monthly profitability. You're making pricing or hiring decisions without financial modelling." },
      { heading: "Virtual CFO vs Regular CA — What's the Difference?", body: "A regular CA handles compliance — tax filings, GST returns, audit. A Virtual CFO handles strategy — where your money is going, whether your business model is profitable, how to structure your finances for growth." },
      { heading: "What MIS Reports Should You Get Monthly?", body: "A good Virtual CFO delivers: P&L vs Budget (with variance). Cash Flow Statement. Accounts Receivable Ageing. Accounts Payable Summary. Revenue by product/service/client. Gross Margin by segment — all by the 10th of each month." },
      { heading: "How Much Does a Virtual CFO Cost?", body: "Virtual CFO retainer pricing in India typically ranges from ₹15,000–50,000 per month depending on business size and scope. At Finpro, we offer tiered packages starting from ₹12,000/month including monthly MIS, cash flow tracking, and quarterly strategic reviews." },
    ],
    related: ["how-to-register-private-limited-company-india", "budget-2024-key-tax-changes", "msme-registration-benefits"],
  },
  {
    slug: "section-43b-msme-payment-rules",
    title: "Section 43B(h): New MSME Payment Rules Every Business Must Know",
    excerpt: "From FY 2023-24, payments to MSME suppliers must be made within 45 days or the expense is disallowed. Here's everything you need to know and how to comply.",
    category: "Compliance",
    tag: "MSME Compliance",
    date: "January 15, 2025",
    readTime: "7 min read",
    author: "CA Arjun Reddy",
    authorRole: "GST Specialist",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop",
    content: [
      { body: "The Finance Act 2023 inserted a new clause (h) in Section 43B of the Income Tax Act. From FY 2023-24, if you delay payment to an MSME vendor, you lose the tax deduction on that expense until it's actually paid." },
      { heading: "What Exactly Does Section 43B(h) Say?", body: "Payments due to Micro and Small Enterprises will only be allowed as a deduction in the year of actual payment. The allowed timeframe is: 15 days if no written agreement exists. 45 days if a written agreement exists. Any amount unpaid beyond this adds back to your taxable income." },
      { heading: "Who is Covered — Micro and Small Only", body: "Section 43B(h) applies only to Micro and Small Enterprises — not Medium. Micro: Investment ≤ ₹1 crore and Turnover ≤ ₹5 crore. Small: Investment ≤ ₹10 crore and Turnover ≤ ₹50 crore. Medium enterprises are NOT covered by this provision." },
      { heading: "How to Check if Your Vendor is MSME-Registered", body: "Ask your vendor for their Udyam Registration Certificate. Alternatively, verify on the Udyam portal using their registration number. If a vendor does not have Udyam registration, Section 43B(h) does not apply." },
      { heading: "Practical Steps to Comply", body: "1. Identify all MSME-registered vendors in your payable ledger. 2. Track invoice dates and payment due dates for each MSME vendor. 3. Ensure payment within the allowed window. 4. At year end, identify unpaid MSME dues beyond the timeline and add them back to taxable income." },
      { heading: "Impact on Working Capital Planning", body: "Businesses with large MSME vendor bases need to rethink their payable cycles. The typical 60-90 day payment terms may no longer be tax-efficient. We recommend a quarterly MSME payable review as part of your Virtual CFO engagement." },
    ],
    related: ["new-tax-regime-vs-old-tax-regime-2024", "gst-annual-return-gstr9-filing-guide", "msme-registration-benefits"],
  },
  {
    slug: "msme-registration-benefits",
    title: "MSME / Udyam Registration: Benefits Every Small Business Should Know",
    excerpt: "Udyam Registration is free, paperless, and takes 10 minutes — but the benefits are enormous. From priority lending to government subsidies, here's why you must register.",
    category: "Business Registration",
    tag: "MSME",
    date: "December 20, 2024",
    readTime: "5 min read",
    author: "CS Neha Kulkarni",
    authorRole: "Company Secretary",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=500&fit=crop",
    content: [
      { body: "Udyam Registration (launched July 2020) is free, entirely online, and self-declared using your PAN and Aadhaar. Yet millions of eligible businesses haven't registered — missing out on significant financial and regulatory benefits." },
      { heading: "Who Qualifies as MSME?", body: "Micro Enterprise — Investment ≤ ₹1 crore AND Turnover ≤ ₹5 crore. Small Enterprise — Investment ≤ ₹10 crore AND Turnover ≤ ₹50 crore. Medium Enterprise — Investment ≤ ₹50 crore AND Turnover ≤ ₹250 crore." },
      { heading: "Benefit 1: Priority Sector Lending", body: "Banks are mandated to lend to MSMEs, meaning faster loan processing, lower documentation requirements, and access to collateral-free loans under the CGTMSE scheme — guaranteeing loans up to ₹5 crore without collateral." },
      { heading: "Benefit 2: Protection Against Delayed Payments", body: "Under the MSMED Act, buyers must pay MSME suppliers within 45 days. If delayed, buyers owe compound interest at 3x the RBI bank rate. From FY 2023-24, Section 43B(h) also disallows the buyer's tax deduction for unpaid MSME dues." },
      { heading: "Benefit 3: Government Scheme Eligibility", body: "Udyam-registered businesses get preference in government tenders (25% procurement from MSMEs is mandated). They also qualify for MUDRA loans, PM Vishwakarma scheme, interest subvention on loans, and ISO certification reimbursement in several states." },
      { heading: "How to Register — It Takes 10 Minutes", body: "Visit udyamregistration.gov.in → For New Entrepreneurs → Enter Aadhaar → Validate with OTP → Fill PAN and business details → Submit. No documents to upload, no fees. Certificate is generated instantly." },
    ],
    related: ["section-43b-msme-payment-rules", "how-to-register-private-limited-company-india", "virtual-cfo-does-your-startup-need-one"],
  },
  {
    slug: "gst-itc-common-mistakes",
    title: "GST Input Tax Credit: 7 Common Mistakes That Trigger Notices",
    excerpt: "ITC disputes are one of the biggest sources of GST notices today. Here are 7 common mistakes businesses make when claiming Input Tax Credit — and how to avoid them.",
    category: "GST & Indirect Tax",
    tag: "ITC Claims",
    date: "December 5, 2024",
    readTime: "6 min read",
    author: "CA Arjun Reddy",
    authorRole: "GST Specialist",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=500&fit=crop",
    content: [
      { body: "With GSTN's data analytics becoming more sophisticated, ITC mismatch notices are now being issued in bulk for FY 2019-20 through 2022-23. Many businesses are receiving Demand Notices for ITC claimed but not appearing in GSTR-2B." },
      { heading: "Mistake 1: Claiming ITC on Blocked Credits", body: "Section 17(5) blocks ITC on: food and beverages, health club memberships, works contract for construction of immovable property, and motor vehicles for personal use. Many businesses inadvertently claim ITC on these — inviting notices." },
      { heading: "Mistake 2: ITC Claimed Without GSTR-2B Reconciliation", body: "From October 2022, ITC is restricted to what appears in GSTR-2B. If your supplier files late, the credit won't appear in your GSTR-2B — and your claim will be flagged. Always reconcile your purchase register with GSTR-2B before GSTR-3B filing." },
      { heading: "Mistake 3: Not Reversing ITC When Supplier Doesn't Pay Tax", body: "If a supplier declares supply in GSTR-1 but doesn't pay tax in GSTR-3B, the ITC is reversed from your account. Rule 37A requires you to reverse ITC in the following GSTR-3B. Many businesses are unaware and continue claiming the credit." },
      { heading: "Mistake 4: ITC on Non-Business Use", body: "ITC is only available on goods and services used for business purposes. If assets or services are partly used for personal purposes, only proportionate ITC can be claimed under Rule 42/43." },
      { heading: "How to Protect Yourself", body: "1. Run monthly GSTR-2B vs purchase register reconciliation. 2. Chase suppliers who haven't filed GSTR-1. 3. Maintain a blocked credit register under Section 17(5). 4. Review ITC reversal obligations under Rule 37A quarterly. 5. Engage an experienced GST consultant to review ITC claims before annual return filing." },
    ],
    related: ["gst-annual-return-gstr9-filing-guide", "section-43b-msme-payment-rules", "new-tax-regime-vs-old-tax-regime-2024"],
  },
  {
    slug: "budget-2024-key-tax-changes",
    title: "Budget 2024: Key Tax Changes Every Business Owner Must Know",
    excerpt: "The Union Budget 2024 brought several important changes to income tax, capital gains, and corporate taxation. Here's a clear summary of what changed and how it affects you.",
    category: "Income Tax",
    tag: "Budget Update",
    date: "November 20, 2024",
    readTime: "7 min read",
    author: "CA Priya Sharma",
    authorRole: "Senior Tax Advisor",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=500&fit=crop",
    content: [
      { body: "The Union Budget 2024 introduced several structural changes to India's tax regime — from capital gains tax rationalization to new TDS provisions. Here's a comprehensive breakdown for business owners and salaried individuals." },
      { heading: "1. Capital Gains Tax Changes", body: "STCG on listed equity (Section 111A): Increased from 15% to 20%. LTCG on listed equity above ₹1.25 lakh: Increased from 10% to 12.5%. LTCG exemption limit raised to ₹1.25 lakh. Holding period for unlisted assets: Reduced to 24 months. 20% LTCG with indexation replaced by 12.5% without indexation — impacting real estate significantly." },
      { heading: "2. Standard Deduction Increase", body: "Standard deduction for salaried individuals under the New Tax Regime increased from ₹50,000 to ₹75,000. Family pension deduction increased from ₹15,000 to ₹25,000. These changes make the New Regime more attractive for a broader salary range." },
      { heading: "3. Angel Tax Abolished", body: "In a major relief for startups, Section 56(2)(viib) — Angel Tax — was completely abolished. Previously, share premium received by unlisted companies above fair market value was taxed as income. This removes a significant hurdle for startup fundraising." },
      { heading: "4. TDS Rate Rationalisation", body: "Several TDS rates were reduced from July 1, 2024: Section 194D (insurance commission): 5% to 2%. Section 194DA (life insurance maturity): 5% to 2%. Section 194H (commission/brokerage): 5% to 2%. Equalisation Levy on e-commerce: Withdrawn." },
      { heading: "5. Vivad se Vishwas 2.0", body: "The government launched Vivad se Vishwas 2.0 to settle pending direct tax disputes as of July 22, 2024. Taxpayers filing before December 31, 2024 can settle at 100% of disputed tax with full waiver of interest and penalty." },
    ],
    related: ["new-tax-regime-vs-old-tax-regime-2024", "section-43b-msme-payment-rules", "gst-itc-common-mistakes"],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slugs: string[]): BlogPost[] {
  return slugs
    .map((s) => getBlogPost(s))
    .filter((p): p is BlogPost => p !== undefined);
}
