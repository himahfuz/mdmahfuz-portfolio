import { Metadata } from 'next';
import { HelpCircle, ChevronDown } from 'lucide-react';
import Mushak66Client from './Mushak66Client';

export const metadata: Metadata = {
  title: 'Mushak 6.6 Form & Format – Online VDS Certificate Generator',
  description:
    'Generate & print NBR standard Mushak 6.6 form and format (VDS Certificate / Mushok 6.6) online in A4 landscape with auto VAT calculation and PDF export.',
  keywords: [
    'mushak 6.6',
    'mushak 6.6 form',
    'mushak 6.6 format',
    'vds certificate 6.6',
    '6.6 mushak',
    'mushok 6.6',
    '6.6 vat challan',
    'vds certificate',
    'mushak 6.6 generator',
    'vat deduction at source certificate',
  ],
  alternates: {
    canonical: 'https://mdmahfuz.com/tools/mushak-6.6',
  },
  openGraph: {
    title: 'Mushak 6.6 Form & Format – Online VDS Certificate Generator',
    description:
      'Generate & print NBR standard Mushak 6.6 form and format (VDS Certificate / Mushok 6.6) online in A4 landscape with auto VAT calculation and PDF export.',
    url: 'https://mdmahfuz.com/tools/mushak-6.6',
    siteName: 'MD Mahfuzur Rahman',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://mdmahfuz.com/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Mushak 6.6 Form & Format – Online VDS Certificate Generator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mushak 6.6 Form & Format – Online VDS Certificate Generator',
    description:
      'Generate & print NBR standard Mushak 6.6 form and format (VDS Certificate / Mushok 6.6) online in A4 landscape with auto VAT calculation and PDF export.',
    images: ['https://mdmahfuz.com/images/og-image.jpg'],
  },
};

const MUSHAK_FAQS = [
  {
    question: 'What is Mushak 6.6 Form & Format (VDS Certificate)?',
    answer:
      'Mushak 6.6 (also spelled Mushok 6.6 or searched as 6.6 Mushak) is the official statutory VAT Deducted at Source (VDS) certificate issued by withholding entities in Bangladesh under Section 49 of the Value Added Tax and Supplementary Duty Act, 2012 and Rule 40(1)(f) of the VAT & SD Rules, 2016. It certifies the exact VAT amount deducted at source from a supplier’s bill and deposited to the government treasury.',
  },
  {
    question: 'What is the difference between Mushak 6.3 VAT Challan and Mushak 6.6?',
    answer:
      'Mushak 6.3 is the tax invoice (VAT challan) issued by the supplier when delivering taxable goods or services. In contrast, Mushak 6.6 (often searched as 6.6 VAT challan or VDS certificate 6.6) is the VAT Deduction at Source certificate issued by the buyer or withholding entity to the supplier after deducting VAT from the bill and depositing it into the government treasury.',
  },
  {
    question: 'How do I fill out and print the Mushak 6.6 format in A4 landscape?',
    answer:
      'Follow 3 quick steps: (1) Enter the Deducting Entity details including Name, Address, BIN, Certificate No., and Date; (2) Add one or more invoice rows referencing the supplier’s Mushak 6.3 challan number, Supply Price, Total VAT, and Deducted VAT amount; (3) Add the authorized signatory details and click Print Mushak 6.6 to print or save a clean A4 landscape PDF.',
  },
  {
    question: 'Who is required to issue a VDS Certificate (Mushak 6.6)?',
    answer:
      'Under Bangladesh VAT law, prescribed withholding entities—including government and semi-government organizations, NGOs approved by the NGO Affairs Bureau, banks, insurance companies, financial institutions, limited companies, and other NBR-specified entities—must deduct VAT at source where applicable and issue a VDS Certificate (Mushak 6.6) to the supplier within 3 working days of depositing the deducted VAT to the treasury.',
  },
];

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://mdmahfuz.com/tools/mushak-6.6#webpage",
      "url": "https://mdmahfuz.com/tools/mushak-6.6",
      "name": "Mushak 6.6 Form & Format – Online VDS Certificate Generator",
      "description":
        "Generate & print NBR standard Mushak 6.6 form and format (VDS Certificate / Mushok 6.6) online in A4 landscape with auto VAT calculation and PDF export.",
      "inLanguage": "en-US",
      "breadcrumb": {
        "@id": "https://mdmahfuz.com/tools/mushak-6.6#breadcrumb",
      },
      "mainEntity": {
        "@id": "https://mdmahfuz.com/tools/mushak-6.6#webapp",
      },
    },
    {
      "@type": "WebApplication",
      "@id": "https://mdmahfuz.com/tools/mushak-6.6#webapp",
      "name": "Mushak 6.6 Form & Format – Online VDS Certificate Generator",
      "url": "https://mdmahfuz.com/tools/mushak-6.6",
      "description":
        "Generate & print NBR standard Mushak 6.6 form and format (VDS Certificate / Mushok 6.6) online in A4 landscape with auto VAT calculation and PDF export.",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "All",
      "browserRequirements": "Requires JavaScript",
      "inLanguage": "en-US",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "BDT",
      },
      "author": {
        "@id": "https://mdmahfuz.com/#person",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://mdmahfuz.com/tools/mushak-6.6#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://mdmahfuz.com/",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Tools",
          "item": "https://mdmahfuz.com/tools",
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mushak 6.6 Form & Format",
          "item": "https://mdmahfuz.com/tools/mushak-6.6",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://mdmahfuz.com/tools/mushak-6.6#faq",
      "mainEntity": MUSHAK_FAQS.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdGraph).replace(/</g, "\\u003c"),
        }}
      />
      <Mushak66Client />

      {/* Guide & FAQ Section (Excluded from print output) */}
      <section
        aria-labelledby="mushak-faq-heading"
        className="w-full max-w-7xl mx-auto mt-10 mb-12 px-2 sm:px-0 print:hidden font-inter"
      >
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center shrink-0">
              <HelpCircle size={22} />
            </div>
            <div>
              <h2
                id="mushak-faq-heading"
                className="font-poppins font-bold text-[20px] sm:text-[24px] text-[var(--color-text-primary)] leading-tight"
              >
                Mushak 6.6 Guide &amp; Frequently Asked Questions
              </h2>
              <p className="text-[14px] text-[var(--color-text-secondary)] mt-0.5">
                Quick guide to the official NBR Mushak 6.6 format, VDS certificate rules, and A4 landscape PDF export.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {MUSHAK_FAQS.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-xl border border-gray-200/80 bg-neutral-50/60 overflow-hidden transition-colors"
              >
                <summary className="flex items-center justify-between p-4 sm:p-5 cursor-pointer list-none select-none font-poppins font-semibold text-[15px] sm:text-[16px] text-[var(--color-text-primary)] hover:text-[var(--color-brand-primary)] transition-colors">
                  <span>{faq.question}</span>
                  <span className="w-7 h-7 rounded-full bg-white border border-gray-200/80 text-[var(--color-text-secondary)] group-open:bg-[var(--color-brand-primary)] group-open:text-white group-open:border-transparent flex items-center justify-center shrink-0 ml-4 transition-transform duration-200 group-open:rotate-180">
                    <ChevronDown size={16} />
                  </span>
                </summary>
                <div className="px-4 sm:px-5 pb-5 pt-2 text-[14px] text-[var(--color-text-secondary)] border-t border-gray-200/60 leading-relaxed bg-white">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
