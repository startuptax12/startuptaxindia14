
export const faqCategories = [
  {
    id: "all",
    title: "All Questions",
    description: "Explore all our frequently asked questions.",
    icon: "Layers",
  },
  {
    id: "registration",
    title: "GST Registration",
    description: "Eligibility, documents and registration process.",
    icon: "FileCheck",
  },
  {
    id: "returns",
    title: "GST Returns",
    description: "Return filing, deadlines and corrections.",
    icon: "Receipt",
  },
  {
    id: "payments",
    title: "GST Payments",
    description: "Tax payments, input tax credit and calculations.",
    icon: "Calculator",
  },
  {
    id: "business",
    title: "Business Setup",
    description: "Company, LLP and business registrations.",
    icon: "Building2",
  },
  {
    id: "compliance",
    title: "Compliance",
    description: "Notices, late fees and ongoing obligations.",
    icon: "ShieldCheck",
  },
  {
    id: "support",
    title: "Pricing & Support",
    description: "Our services, fees and expert assistance.",
    icon: "Headset",
  },
];

export const faqQuestions = [
  {
    id: 1,
    category: "registration",
    question: "Who is required to register under GST in India?",
    answer:
      "GST registration requirements depend on factors such as turnover, the nature of business, the type of supply and applicable statutory provisions. Certain businesses may need registration even below the general turnover threshold. The applicable rules should be checked for your specific business.",
    popular: true,
    readTime: "2 min read",
    related: [2, 3, 4],
  },
  {
    id: 2,
    category: "registration",
    question: "What documents are required for GST registration?",
    answer:
      "Commonly required documents include PAN, proof of business constitution, identity and address proof of the proprietor or authorised signatory, business address proof, photographs and bank account details where applicable. Additional documents may be required depending on the business structure and premises.",
    popular: true,
    readTime: "2 min read",
    related: [1, 3, 5],
  },
  {
    id: 3,
    category: "registration",
    question: "How long does GST registration take?",
    answer:
      "The timeline depends on the completeness of the application, document verification and whether the GST department requests clarification or additional information. A properly prepared application can help avoid unnecessary delays, but the final processing time is determined by the department.",
    popular: true,
    readTime: "1 min read",
    related: [1, 2, 5],
  },
  {
    id: 4,
    category: "registration",
    question: "Can I apply for GST registration online?",
    answer:
      "Yes. GST registration applications are submitted through the official GST portal. Applicants need to provide the required business details, upload supporting documents and complete the applicable authentication process.",
    popular: false,
    readTime: "1 min read",
    related: [1, 2],
  },
  {
    id: 5,
    category: "registration",
    question: "Can I update my business details after GST registration?",
    answer:
      "Yes. Certain registration details can be amended through the GST portal. The amendment process and supporting documents depend on whether the change relates to core or non-core information. Some changes require approval by the tax authorities.",
    popular: false,
    readTime: "2 min read",
    related: [2, 3],
  },
  {
    id: 6,
    category: "returns",
    question: "What is a GST return?",
    answer:
      "A GST return is a statement filed by a registered taxpayer containing details of applicable outward supplies, inward supplies, tax liability, input tax credit and tax payments. The form and filing frequency depend on the taxpayer's registration and applicable scheme.",
    popular: true,
    readTime: "2 min read",
    related: [7, 8, 9],
  },
  {
    id: 7,
    category: "returns",
    question: "What is the difference between GSTR-1 and GSTR-3B?",
    answer:
      "GSTR-1 generally reports details of outward supplies. GSTR-3B is a summary return used to declare tax liability and claim eligible input tax credit, among other details. Both returns serve different purposes and should be reconciled carefully.",
    popular: true,
    readTime: "2 min read",
    related: [6, 8, 9],
  },
  {
    id: 8,
    category: "returns",
    question: "What happens if I file my GST return late?",
    answer:
      "Late filing may result in applicable late fees and interest, depending on the return, delay and tax liability. Continued non-compliance can also lead to additional consequences under GST law. Filing on time helps maintain compliance.",
    popular: true,
    readTime: "2 min read",
    related: [6, 7, 9],
  },
  {
    id: 9,
    category: "returns",
    question: "Can I revise a GST return after filing?",
    answer:
      "GST returns generally cannot be revised directly after submission. Errors may need to be corrected through the permitted amendment or adjustment mechanisms in a subsequent return, subject to applicable legal conditions and time limits.",
    popular: false,
    readTime: "2 min read",
    related: [6, 7, 8],
  },
  {
    id: 10,
    category: "payments",
    question: "What is Input Tax Credit (ITC)?",
    answer:
      "Input Tax Credit is the credit of eligible GST paid on business purchases that can be used to pay output GST liability, subject to the conditions and restrictions under GST law. Proper invoices, receipt of supplies, return compliance and other statutory conditions are important.",
    popular: true,
    readTime: "2 min read",
    related: [11, 12],
  },
  {
    id: 11,
    category: "payments",
    question: "Can every business purchase qualify for ITC?",
    answer:
      "No. ITC is subject to eligibility conditions and restrictions. Certain goods and services are blocked or restricted under GST law, and credits may also be unavailable when statutory conditions are not met. Each expense should be reviewed before claiming credit.",
    popular: false,
    readTime: "2 min read",
    related: [10, 12],
  },
  {
    id: 12,
    category: "payments",
    question: "How can I check my GST payment details?",
    answer:
      "Registered taxpayers can review payment-related information through the official GST portal, including the electronic cash ledger, credit ledger and liability register. These records help track deposits, available credits and outstanding liabilities.",
    popular: false,
    readTime: "1 min read",
    related: [10, 11],
  },
  {
    id: 13,
    category: "business",
    question: "Should I choose a proprietorship, LLP or private limited company?",
    answer:
      "The right structure depends on ownership, liability, investment plans, compliance requirements, taxation and long-term business goals. A proprietorship is simpler to establish, while an LLP or private limited company may be more suitable for businesses with multiple owners or expansion plans.",
    popular: true,
    readTime: "3 min read",
    related: [14, 15],
  },
  {
    id: 14,
    category: "business",
    question: "Can a new startup register for GST?",
    answer:
      "Yes. A startup can apply for GST registration when registration is required or when it is eligible and chooses to register voluntarily. The decision should consider the business model, customers, supplies and applicable GST provisions.",
    popular: false,
    readTime: "2 min read",
    related: [1, 13],
  },
  {
    id: 15,
    category: "business",
    question: "Do I need a separate business bank account?",
    answer:
      "A separate business bank account can help maintain clear financial records and simplify business transactions. Specific banking requirements depend on the legal structure, bank policies and applicable registration requirements.",
    popular: false,
    readTime: "1 min read",
    related: [13, 14],
  },
  {
    id: 16,
    category: "compliance",
    question: "What should I do if I receive a GST notice?",
    answer:
      "Read the notice carefully, identify the issue, note the response deadline and review the relevant returns and supporting documents. A response should address the specific points raised and include appropriate evidence. Professional assistance can help where the matter is complex.",
    popular: true,
    readTime: "2 min read",
    related: [17, 18],
  },
  {
    id: 17,
    category: "compliance",
    question: "What happens if my GST registration is cancelled?",
    answer:
      "Cancellation can affect the ability to collect GST and claim input tax credit. The taxpayer may have additional return, payment or finalisation obligations. Depending on the circumstances, an application for revocation may be available within the prescribed conditions and time limits.",
    popular: false,
    readTime: "2 min read",
    related: [16, 18],
  },
  {
    id: 18,
    category: "compliance",
    question: "Is GST compliance required even when there are no sales?",
    answer:
      "Depending on the taxpayer's registration type and applicable rules, returns may still be required for a period with no business activity. These are commonly called nil returns. Check the filing obligations applicable to your registration.",
    popular: false,
    readTime: "2 min read",
    related: [6, 8, 16],
  },
  {
    id: 19,
    category: "support",
    question: "How much do GST registration and return filing services cost?",
    answer:
      "Professional fees depend on the type of service, business structure, transaction volume, complexity and ongoing support required. Contact our team with your requirements to receive a suitable service quotation.",
    popular: true,
    readTime: "1 min read",
    related: [20, 21],
  },
  {
    id: 20,
    category: "support",
    question: "Can I get assistance with multiple GST services?",
    answer:
      "Yes. You can discuss multiple requirements such as registration, return filing, reconciliation, amendments and compliance support with our team. We can review your requirements and explain the services that may be relevant.",
    popular: false,
    readTime: "1 min read",
    related: [19, 21],
  },
  {
    id: 21,
    category: "support",
    question: "How can I speak with a GST expert?",
    answer:
      "You can reach our team through the contact details and enquiry form on our website. Share a short description of your business and the assistance you need so that we can direct your enquiry appropriately.",
    popular: false,
    readTime: "1 min read",
    related: [19, 20],
  },
];
