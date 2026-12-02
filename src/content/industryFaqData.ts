export interface IndustryFaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface IndustryFaqGroup {
  badge?: string;
  headline?: string;
  subtitle?: string;
  items: IndustryFaqItem[];
}

export const INDUSTRY_FAQS: Record<string, IndustryFaqGroup> = {
  courier: {
    badge: "Courier Billing FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Common questions about recording courier bookings and creating customer invoices.",
    items: [
      {
        id: 1,
        question: "What courier details can I keep with a booking?",
        answer: "Record the sender, recipient and parcel information relevant to the booking, along with the service charges.",
      },
      {
        id: 2,
        question: "Can I create an invoice for a courier booking?",
        answer: "Use the booking and charge details to prepare a customer invoice and keep the transaction with your business records.",
      },
      {
        id: 3,
        question: "Can I record additional courier charges?",
        answer: "Add the charges that apply to the service before reviewing and saving the customer bill.",
      },
    ],
  },
  marbles: {
    badge: "Marble & Granite FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Answers about slab measurements, area-based billing, units, and delivery details.",
    items: [
      {
        id: 1,
        question: "How do I enter slab measurements for billing?",
        answer:
          "Add the length, width, and quantity for each slab row. Vinimay calculates the area and applies the rate entered for the line.",
      },
      {
        id: 2,
        question: "Can I bill in square feet or square meters?",
        answer:
          "Vinimay supports square feet and square meters for stone measurements. Choose the unit that matches the way you record and sell your material.",
      },
      {
        id: 3,
        question: "Can I add truck and transporter details to an invoice?",
        answer:
          "You can record transport details such as the truck number, transporter, LR/Bilty number, and E-Way Bill number with a transaction when they apply.",
      },
      {
        id: 4,
        question: "Can I use a different delivery address?",
        answer:
          "Yes. Add a separate delivery address when the material is being sent to a location other than the customer's billing address.",
      },
      {
        id: 5,
        question: "Can I reuse a slab line on another invoice?",
        answer:
          "You can duplicate a slab entry to avoid entering similar dimensions again.",
      },
    ],
  },
  travels: {
    badge: "Travel Billing FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Answers about recording trip details, charges and customer invoices.",
    items: [
      {
        id: 1,
        question: "What trip details can I record?",
        answer: "Keep the travel date, route, vehicle information and customer details with the booking.",
      },
      {
        id: 2,
        question: "Can I include trip charges on the invoice?",
        answer: "Record the agreed fare and other applicable trip charges, then review them before creating the customer bill.",
      },
      {
        id: 3,
        question: "Can I keep a record of customer bookings?",
        answer: "Save travel transactions with the customer details so you can refer to the booking and its invoice later.",
      },
    ],
  },
  transportation: {
    badge: "Transport Billing FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Answers about keeping trip, freight and customer billing records organized.",
    items: [
      {
        id: 1,
        question: "What information can I record for a transport trip?",
        answer: "Keep trip, route, vehicle and cargo details together with the customer transaction.",
      },
      {
        id: 2,
        question: "Can I include freight and trip costs in billing?",
        answer: "Record the agreed freight and relevant charges, then review the details before preparing an invoice.",
      },
      {
        id: 3,
        question: "Can I keep transport expenses with a trip?",
        answer: "Record relevant trip costs alongside the transport transaction for reference in your business records.",
      },
    ],
  },
  manufacturing: {
    badge: "Manufacturing & Production FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Learn how product BOMs, production entries and inventory records fit together.",
    items: [
      {
        id: 1,
        question: "What is a bill of materials (BOM)?",
        answer: "A BOM lists the materials and quantities used to make a finished product. It gives you a reference for recording production and related inventory.",
      },
      {
        id: 2,
        question: "How do I record production?",
        answer: "Enter the finished product and the quantity produced in the production workflow, then review the resulting inventory records.",
      },
      {
        id: 3,
        question: "How does production relate to inventory?",
        answer: "The production workflow connects the materials used with the finished goods recorded in inventory.",
      },
    ],
  },
  properties: {
    badge: "Property Billing FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Answers about organizing property transactions, buyer details and billing records.",
    items: [
      {
        id: 1,
        question: "What property details can I keep with a transaction?",
        answer: "Record relevant property or unit information alongside the buyer and transaction details.",
      },
      {
        id: 2,
        question: "Can I record buyer payments?",
        answer: "Keep payment information with the related buyer and transaction records.",
      },
      {
        id: 3,
        question: "Can I prepare a bill for a property transaction?",
        answer: "Review the recorded transaction details and prepare the customer billing document.",
      },
    ],
  },
  restaurant: {
    badge: "Restaurant Billing FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Common questions about recording food sales and customer bills.",
    items: [
      {
        id: 1,
        question: "Can I create itemized restaurant bills?",
        answer: "Add the food or beverage products and quantities to a customer transaction, then review and save the bill.",
      },
      {
        id: 2,
        question: "Can I keep restaurant product records?",
        answer: "Keep the product information used for sales organized with your business records.",
      },
      {
        id: 3,
        question: "Can I review previous sales?",
        answer: "Use your saved transactions to refer back to customer bills and sales details.",
      },
    ],
  },
  service: {
    badge: "Service Billing FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Answers about recording services, charges and customer invoices.",
    items: [
      {
        id: 1,
        question: "Can I describe the service on a customer invoice?",
        answer: "Add a description of the service to the customer transaction before preparing the bill.",
      },
      {
        id: 2,
        question: "Can I include service charges and products together?",
        answer: "Record the service charges and relevant product line items on the transaction when needed.",
      },
      {
        id: 3,
        question: "Can I keep a record of service invoices?",
        answer: "Save the customer bill with its service and transaction details for future reference.",
      },
    ],
  },
  gyms: {
    badge: "Gym & Fitness Billing FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Answers about member records, membership billing and payment tracking.",
    items: [
      {
        id: 1,
        question: "Can I keep member details with a membership transaction?",
        answer: "Keep the customer or member details alongside the related membership and billing records.",
      },
      {
        id: 2,
        question: "Can I record membership payments?",
        answer: "Record payments with the membership transaction and review the customer balance.",
      },
      {
        id: 3,
        question: "Can I create bills for fitness services?",
        answer: "Add the relevant membership or service details to a customer transaction and prepare a bill.",
      },
    ],
  },
  kirana: {
    badge: "Grocery & Kirana Billing FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Common questions about itemized bills, stock records and customer balances.",
    items: [
      {
        id: 1,
        question: "Can I create itemized grocery bills?",
        answer: "Yes. Select products and enter quantities to create an itemized customer bill.",
      },
      {
        id: 2,
        question: "Can I record grocery purchases and product quantities?",
        answer: "Keep purchase transactions and product quantity records organized with your business information.",
      },
      {
        id: 3,
        question: "Can I track customer balances?",
        answer: "Record customer payments and review outstanding balances in the customer account records.",
      },
    ],
  },
  trading: {
    badge: "Wholesale & Trading FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Answers about sales invoices, supplier purchases and party records.",
    items: [
      {
        id: 1,
        question: "Can I create GST and non-GST sales bills?",
        answer: "Vinimay supports GST and non-GST billing. Select the document type that fits the transaction.",
      },
      {
        id: 2,
        question: "Can I record supplier purchases?",
        answer: "Record supplier purchase transactions and keep them alongside your supplier and product records.",
      },
      {
        id: 3,
        question: "Can I review customer and supplier balances?",
        answer: "Record payments and review outstanding balances in customer and supplier accounts.",
      },
    ],
  },
  general: {
    badge: "General Business FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Answers about GST billing, stock tracking, customer balances, and using Vinimay online.",
    items: [
      {
        id: 1,
        question: "Who is Vinimay designed for?",
        answer:
          "Vinimay supports businesses across industries, including retailers, wholesalers, traders, manufacturers, transport operators, and service providers. Its billing, stock, and accounting tools can be used for the workflows that fit your business.",
      },
      {
        id: 2,
        question: "Can I use Vinimay for free?",
        answer:
          "Yes. Vinimay is free to use, with no annual renewal fee for the billing and business tools described on this page.",
      },
      {
        id: 3,
        question: "Can I create both GST and non-GST bills?",
        answer:
          "Vinimay supports GST invoices and non-GST bills. Choose the document type that fits your business and transaction.",
      },
      {
        id: 4,
        question: "Do I need to install desktop software?",
        answer:
          "No. You can access Vinimay through a web browser, so you do not need to install traditional desktop billing software.",
      },
    ],
  },

  all: {
    badge: "Industry Solutions FAQ",
    headline: "Frequently Asked Questions",
    subtitle: "Common questions about using Vinimay for billing, stock and business records.",
    items: [
      {
        id: 1,
        question: "Which types of businesses can use Vinimay?",
        answer: "Vinimay provides billing, inventory and business record tools that can support a range of business workflows. Review the relevant solution page for details.",
      },
      {
        id: 2,
        question: "Can I create GST and non-GST bills?",
        answer: "Vinimay supports GST invoices and non-GST bills. Choose the document type that fits your transaction.",
      },
      {
        id: 3,
        question: "Where can I learn what a solution includes?",
        answer: "Each industry page describes a relevant billing and record-keeping workflow. Contact Vinimay if you need to confirm a specific feature for your business.",
      },
    ],
  },
};

// Aliases
INDUSTRY_FAQS["restaurants"] = INDUSTRY_FAQS["restaurant"];
INDUSTRY_FAQS["transport"] = INDUSTRY_FAQS["transportation"];
INDUSTRY_FAQS["gym"] = INDUSTRY_FAQS["gyms"];
INDUSTRY_FAQS["fitness"] = INDUSTRY_FAQS["gyms"];
INDUSTRY_FAQS["travel"] = INDUSTRY_FAQS["travels"];

export function getIndustryFaq(industryId: string): IndustryFaqGroup {
  const rawId = (industryId || "").toLowerCase().trim();
  if (INDUSTRY_FAQS[rawId]) {
    return INDUSTRY_FAQS[rawId];
  }
  const singular = rawId.endsWith("ies")
    ? rawId.replace(/ies$/, "y")
    : rawId.replace(/s$/, "");
  if (INDUSTRY_FAQS[singular]) {
    return INDUSTRY_FAQS[singular];
  }
  return INDUSTRY_FAQS["general"];
}
