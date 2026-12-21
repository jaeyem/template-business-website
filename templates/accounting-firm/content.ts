export const firm = {
  name: "Halden & Marsh",
  full: "Halden & Marsh, CPAs",
  phone: "(206) 555-0148",
  phoneHref: "tel:+12065550148",
  email: "office@haldenmarsh.example",
  street: "600 Union Street, Suite 1410",
  city: "Lakemont, WA 98104",
  linkedin: "https://www.linkedin.com/",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=accountant",
};

export const deadlines = [
  { date: "Jan 15", year: "2027", what: "Fourth-quarter estimated tax payment", who: "Self-employed and investors" },
  { date: "Jan 31", year: "2027", what: "W-2 and 1099-NEC forms due to workers", who: "Employers" },
  { date: "Mar 15", year: "2027", what: "S corporation and partnership returns", who: "Businesses" },
  { date: "Apr 15", year: "2027", what: "Individual returns and first-quarter estimates", who: "Everyone" },
];

export type Service = { name: string; text: string; fee: string };
export type Audience = { id: string; label: string; intro: string; services: Service[] };

export const audiences: Audience[] = [
  {
    id: "individuals",
    label: "Individuals & families",
    intro: "Returns prepared by the same CPA each year, who knows your history and plans ahead with you.",
    services: [
      { name: "Individual tax return", text: "Federal and state returns, including itemized deductions and investment income.", fee: "From $450" },
      { name: "Rental property schedules", text: "Depreciation, expense tracking and passive loss planning for each property.", fee: "From $175 per property" },
      { name: "Tax planning session", text: "A mid-year review of withholding, retirement contributions and big decisions.", fee: "$250" },
      { name: "IRS letters and audits", text: "We respond on your behalf and represent you through any examination.", fee: "From $300" },
    ],
  },
  {
    id: "business",
    label: "Small businesses",
    intro: "Monthly bookkeeping, payroll and year-end returns under one flat fee, so there are no surprise invoices.",
    services: [
      { name: "Monthly bookkeeping", text: "Reconciled books and a one-page report by the 10th of each month.", fee: "From $350 / month" },
      { name: "Business tax returns", text: "S corporation, partnership, LLC and C corporation federal and state returns.", fee: "From $1,400" },
      { name: "Payroll", text: "Pay runs, quarterly filings and year-end W-2s for teams of 1 to 50.", fee: "From $95 / month" },
      { name: "Entity and S-corp election", text: "Advice on structure and reasonable salary, plus the filings to make it happen.", fee: "$650" },
    ],
  },
  {
    id: "nonprofits",
    label: "Nonprofits",
    intro: "Clean books your board can read, and a Form 990 filed on time every year.",
    services: [
      { name: "Form 990 preparation", text: "990, 990-EZ or 990-N, with schedules and state charity filings.", fee: "From $1,200" },
      { name: "Fund accounting", text: "Restricted and unrestricted funds tracked separately, every month.", fee: "From $400 / month" },
      { name: "Board financial reports", text: "Quarterly statements and a plain-language summary for your board.", fee: "From $300 / quarter" },
    ],
  },
];

export const reasons = [
  { title: "The same CPA every year", text: "Your accountant is a partner or senior CPA who stays with you, not a seasonal preparer." },
  { title: "A fixed fee, agreed in advance", text: "We quote your annual fee before any work starts. Questions by email or phone are included." },
  { title: "Answers within one business day", text: "Even in April. Every client has a direct line to their CPA and a named backup." },
];

export type Person = { id: string; name: string; role: string; creds: string; bio: string; focus: string };

export const people: Person[] = [
  { id: "partner-1", name: "Robert Halden", role: "Founding partner", creds: "CPA, 31 years", focus: "Small business and succession planning", bio: "Robert spent twelve years at a national firm before founding the practice in 2005. He still prepares returns for some of his first clients and their children." },
  { id: "partner-2", name: "Elena Marsh", role: "Partner", creds: "CPA, enrolled agent", focus: "IRS representation and nonprofits", bio: "Elena joined in 2011 and leads our nonprofit practice. She has represented clients in more than 200 IRS examinations." },
  { id: "staff-1", name: "Daniel Osei", role: "Senior accountant", creds: "CPA", focus: "Real estate and rental portfolios", bio: "Daniel works with landlords and real estate investors, and runs our quarterly tax planning reviews." },
  { id: "staff-2", name: "Sofia Brandt", role: "Bookkeeping manager", creds: "Certified bookkeeper", focus: "Monthly books and payroll", bio: "Sofia leads a team of three bookkeepers and makes sure every client report goes out by the 10th." },
];

export const testimonials = [
  { text: "Elena handled a three-year IRS audit for our nonprofit without our board ever needing to panic. We closed it with no changes.", name: "Martin G.", org: "Executive director, Lakemont Food Share" },
  { text: "I switched from doing my own books to Sofia’s team and got eight hours a month back. Their reports are the first ones I actually read.", name: "Yuki T.", org: "Owner, Tidepool Ceramics" },
  { text: "Robert has done our family’s taxes for 15 years. He caught a retirement contribution mistake that saved us more than his fee.", name: "Carol and Ben A.", org: "Clients since 2010" },
];

export const faqs = [
  { q: "When should I send my documents?", a: "As soon as you have them, and by March 1 to be sure of an April 15 filing. Anything later may need an extension, which we file for you at no extra charge." },
  { q: "Can we meet online?", a: "Yes. About half of our clients never visit the office. We use a secure client portal for documents and video calls for meetings." },
  { q: "Do you work with clients outside Washington?", a: "We prepare returns in all 50 states and work with clients across the country, though most are in the Puget Sound area." },
  { q: "How do you charge?", a: "Flat fees agreed in advance, either per return or as a monthly package. We never bill by the hour for routine questions." },
  { q: "What if I’m behind on several years?", a: "It’s more common than you’d think. We’ll prioritize the years that matter most, set up a plan with the IRS if needed, and get you current." },
];

export const checklist = [
  "Last year’s federal and state returns",
  "W-2s from every employer",
  "1099s for interest, dividends, freelance work and investments",
  "Mortgage interest statement (Form 1098)",
  "Property tax and charitable giving receipts",
  "Childcare provider names and amounts paid",
  "Health insurance forms (1095-A, B or C)",
  "Estimated tax payments you made this year",
];

export const hours = [
  { d: "Monday – Friday", t: "8:30 am – 5:30 pm" },
  { d: "Saturday (Feb – Apr)", t: "9:00 am – 1:00 pm" },
  { d: "Sunday", t: "Closed" },
];
