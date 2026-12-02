export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
}

export interface WorkflowStepItem {
  id: string;
  badgeTime: string;
  badgeTag: string;
  title: string;
  category: string;
  previewVariant: "catalog" | "inventory" | "billing" | "parties" | "reports";
}

export interface IndustryPageData {
  id: string;
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  hero: {
    badge: string;
    title: string;
    lead: string;
    trustChips: string[];
    windowTitle?: string;
    windowSubtitle: string;
    badgeCode: string;
    customerName: string;
    customerGstin: string;
    chips: string[];
  };
  capabilities: {
    headline: string;
    items: CapabilityItem[];
  };
  workflow: {
    titlePrefix: string;
    handwrittenScript: string;
    titleSuffix: string;
    subtitle: string;
    steps: WorkflowStepItem[];
  };
}

export const INDUSTRY_PAGES: Record<string, IndustryPageData> = {
  courier: {
    id: "courier",
    meta: {
      title: "Courier Billing Software for Parcel Services | Vinimay",
      description: "Record courier bookings with sender, recipient, parcel, and charge details, then create invoices and keep customer records in Vinimay.",
      keywords: ["courier billing software", "parcel invoice software", "courier business invoicing", "courier customer records"],
    },
    hero: {
      badge: "Courier & Parcel Services",
      title: "Courier billing with parcel and customer details",
      lead: "Record sender and recipient information, enter parcel details and charges, and create an invoice for each courier booking.",
      trustChips: ["Sender and recipient details", "Parcel booking records", "Courier invoices"],
      windowSubtitle: "/ Courier Sales Form",
      badgeCode: "COUR-2026",
      customerName: "Blue Express Courier Counter",
      customerGstin: "Booking recorded",
      chips: ["Booking details entered", "Parcel details added", "Charges recorded", "Invoice prepared"],
    },
    capabilities: {
      headline: "Keep courier bookings and billing details together",
      items: [
        { number: "01", title: "Sender and recipient details", description: "Keep customer and delivery information together for each booking." },
        { number: "02", title: "Add parcel details", description: "Record package information and the charges for the service." },
        { number: "03", title: "Create customer invoices", description: "Prepare an invoice from the booking details and keep it with your business records." },
        { number: "04", title: "Review customer transactions", description: "Find courier sales and customer balances alongside your other business records." },
      ],
    },
    workflow: {
      titlePrefix: "How courier billing works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Record a booking, add its parcel and charge details, then create an invoice.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "BOOKING", title: "Enter the booking and customer details", category: "CUSTOMER AND BOOKING INFORMATION", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "PARCEL", title: "Add sender, recipient and parcel details", category: "SENDER / RECIPIENT / PACKAGE", previewVariant: "parties" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "CHARGES", title: "Enter service charges", category: "PARCEL SERVICE CHARGES", previewVariant: "inventory" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "REVIEW", title: "Review booking and charge details", category: "CHECK CUSTOMER / PARCEL / CHARGES", previewVariant: "reports" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "INVOICE", title: "Create and save the customer invoice", category: "BOOKING AND INVOICE RECORD", previewVariant: "billing" },
      ],
    },
  },

  marbles: {
    id: "marbles",
    meta: {
      title: "Marble Billing Software with Sq. Ft. Calculator | Vinimay",
      description:
        "Create marble, granite, and tile invoices with slab dimensions, area-based pricing, GST, and delivery details. Keep sales and customer records together in Vinimay.",
      keywords: ["marble billing software", "granite billing software", "tile billing software", "sq ft billing software", "marble invoice software"],
    },
    hero: {
      badge: "Marble, Granite & Tile Businesses",
      title: "Marble Billing with Sq. Ft. Calculation",
      lead: "Enter slab dimensions and quantities, review the calculated area and amount, then add GST and delivery details to the invoice.",
      trustChips: ["Slab dimensions to area total", "Sq. ft. and sq. m. units", "Add delivery details to invoices"],
      windowSubtitle: "/ Marble Transaction Form",
      badgeCode: "MRBL-8921",
      customerName: "Royal Marble & Granites",
      customerGstin: "Truck and delivery details",
      chips: ["Slab sizes entered", "Area total calculated", "Transport details added", "Invoice ready to share"],
    },
    capabilities: {
      headline: "From slab measurements to a customer invoice",
      items: [
        { number: "01", title: "Enter Slab Dimensions", description: "Add length, width, and quantity for each slab row. Vinimay totals the measured area for your bill." },
        { number: "02", title: "Calculate Area-Based Amounts", description: "Set a rate per square foot and review the line amount based on the dimensions entered." },
        { number: "03", title: "Add Transport Information", description: "Record truck, transporter, LR/Bilty, and E-Way Bill details with the transaction when needed." },
        { number: "04", title: "Use Sq. Ft. or Sq. M.", description: "Choose the stone measurement unit that matches how your business sells and records material." },
        { number: "05", title: "Add Delivery Details", description: "Include a separate delivery address when goods need to be unloaded somewhere other than the billing address." },
        { number: "06", title: "Reuse Slab Entries", description: "Duplicate a slab line when you need to enter similar dimensions again, reducing repeated data entry." },
      ],
    },
    workflow: {
      titlePrefix: "From slab measurements to",
      handwrittenScript: "customer invoice",
      titleSuffix: "",
      subtitle: "Enter slab sizes, review area totals, and add billing and delivery details.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "SETUP", title: "Select Customer & Marble Business", category: "CUSTOMER DETAILS / INVOICE SETUP", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "SIZES", title: "Enter Slab Dimensions", category: "LENGTH / WIDTH / QUANTITY", previewVariant: "inventory" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "DELIVERY", title: "Add Transport Details", category: "TRUCK / TRANSPORTER / E-WAY BILL DETAILS", previewVariant: "billing" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "BILLING", title: "Review GST & Invoice Total", category: "TAX DETAILS / AREA-BASED AMOUNTS", previewVariant: "parties" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "INVOICE", title: "Print or Share the Invoice", category: "INVOICE PDF / CUSTOMER RECORD", previewVariant: "reports" },
      ],
    },
  },
  travels: {
    id: "travels",
    meta: {
      title: "Travel Billing Software for Cab & Tour Operators | Vinimay",
      description: "Record travel dates, routes, vehicle and trip charges, then create customer invoices and keep booking details organized with Vinimay.",
      keywords: ["travel billing software", "cab invoice software", "tour operator billing", "travel booking records"],
    },
    hero: {
      badge: "Travels & Passenger Vehicle Hire",
      title: "Travel booking records and customer billing",
      lead: "Keep trip dates, routes, vehicle information and agreed charges together, then prepare a clear invoice for your customer.",
      trustChips: ["Trip and route details", "Vehicle information", "Customer invoices"],
      windowSubtitle: "/ Travel Transaction Form",
      badgeCode: "TRVL-504",
      customerName: "Golden Triangle Passenger Trip",
      customerGstin: "Trip recorded",
      chips: ["Trip details entered", "Vehicle information added", "Charges recorded", "Invoice prepared"],
    },
    capabilities: {
      headline: "From trip details to a customer invoice",
      items: [
        { number: "01", title: "Record trip information", description: "Add the travel date, route and relevant vehicle details to the booking." },
        { number: "02", title: "Enter agreed charges", description: "Record the fixed or distance-based charges and any additional trip costs." },
        { number: "03", title: "Prepare the invoice", description: "Review the booking details and charges before creating the customer bill." },
        { number: "04", title: "Keep customer records organized", description: "Find travel transactions and customer balances with your other business records." },
      ],
    },
    workflow: {
      titlePrefix: "How travel billing works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Add the trip information and charges, then review and create the customer invoice.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "BOOKING", title: "Add the travel booking", category: "CUSTOMER AND TRIP DATE", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "ROUTE", title: "Enter route and vehicle details", category: "FROM / TO / VEHICLE", previewVariant: "inventory" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "CHARGES", title: "Record agreed trip charges", category: "FARE AND ADDITIONAL COSTS", previewVariant: "parties" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "REVIEW", title: "Review the trip and charges", category: "CHECK BOOKING DETAILS", previewVariant: "reports" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "INVOICE", title: "Create and save the customer invoice", category: "TRIP AND INVOICE RECORD", previewVariant: "billing" },
      ],
    },
  },

  transportation: {
    id: "transportation",
    meta: {
      title: "Transport Billing Software for Trips & Freight | Vinimay",
      description: "Keep trip, route, cargo, freight and expense details organized, and create customer invoices for transport services with Vinimay.",
      keywords: ["transport billing software", "freight invoice software", "transport trip records", "logistics invoicing"],
    },
    hero: {
      badge: "Transport, Cargo & Fleet Haulage",
      title: "Organize transport trips and freight billing",
      lead: "Record trip, route, cargo and freight details in one place, then prepare an invoice and review the related customer records.",
      trustChips: ["Trip and route records", "Freight and expense details", "Transport invoices"],
      windowSubtitle: "/ Trips Management Module",
      badgeCode: "TRIP-9021",
      customerName: "National Highway Logistics",
      customerGstin: "Trip recorded",
      chips: ["Route recorded", "Cargo details added", "Freight entered", "Invoice prepared"],
    },
    capabilities: {
      headline: "A clear record for each transport transaction",
      items: [
        { number: "01", title: "Record trip details", description: "Keep route, vehicle and trip information together for each transport job." },
        { number: "02", title: "Add cargo and freight information", description: "Enter cargo details, agreed freight and other charges for the trip." },
        { number: "03", title: "Track trip expenses", description: "Record relevant trip costs alongside the transport transaction." },
        { number: "04", title: "Create a freight invoice", description: "Review the transport details and prepare a customer invoice." },
      ],
    },
    workflow: {
      titlePrefix: "How transport billing works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Capture trip details, add charges and expenses, then prepare the freight invoice.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "TRIP", title: "Create a trip record", category: "TRIP AND VEHICLE DETAILS", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "ROUTE", title: "Add route and cargo information", category: "FROM / TO / CARGO", previewVariant: "inventory" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "FREIGHT", title: "Enter freight and trip costs", category: "AGREED CHARGES / EXPENSES", previewVariant: "parties" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "REVIEW", title: "Review trip and freight details", category: "CHECK ROUTE / CARGO / CHARGES", previewVariant: "reports" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "INVOICE", title: "Prepare and save the freight invoice", category: "TRIP AND INVOICE RECORD", previewVariant: "billing" },
      ],
    },
  },

  manufacturing: {
    id: "manufacturing",
    meta: {
      title: "Manufacturing Inventory Software with BOM | Vinimay",
      description:
        "Create product BOMs, record production quantities, deduct consumed materials from stock, and add finished goods to inventory with Vinimay.",
      keywords: ["manufacturing inventory software", "BOM software", "production tracking", "raw material inventory", "finished goods inventory"],
    },
    hero: {
      badge: "Manufacturing & Production",
      title: "Track materials and finished goods through production",
      lead: "Set up the materials used in a finished product, record a production run, and keep raw-material and finished-goods inventory up to date in Vinimay.",
      trustChips: ["Product bill of materials", "Production entry", "Inventory updates"],
      windowSubtitle: "/ Inventory Production Desk",
      badgeCode: "BOM-PROD-01",
      customerName: "Precision Manufacturing Works",
      customerGstin: "Production recorded: 50 units",
      chips: ["Product BOM", "Production quantity recorded", "Raw materials updated", "Finished goods added to stock"],
    },
    capabilities: {
      headline: "A connected production and inventory workflow",
      items: [
        { number: "01", title: "Define a product BOM", description: "List the raw materials and quantities used to make a finished product." },
        { number: "02", title: "Record a production run", description: "Enter the quantity produced to record the run in your inventory workflow." },
        { number: "03", title: "Update raw-material stock", description: "Track material consumption against the BOM when production is recorded." },
        { number: "04", title: "Add finished goods to inventory", description: "Keep the completed product's stock updated after production." },
      ],
    },
    workflow: {
      titlePrefix: "How production works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Set up the product materials, record what you make, and update inventory as production is completed.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "BOM", title: "List materials for a finished product", category: "ADD RAW MATERIALS AND QUANTITIES", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "PRODUCTION", title: "Record the quantity produced", category: "ENTER PRODUCTION OUTPUT", previewVariant: "inventory" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "MATERIALS", title: "Update consumed material stock", category: "MATERIAL USAGE LINKED TO THE BOM", previewVariant: "parties" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "FINISHED GOODS", title: "Update finished product inventory", category: "COMPLETED GOODS ADDED TO STOCK", previewVariant: "billing" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "REVIEW", title: "Review production and stock updates", category: "CHECK MATERIALS AND FINISHED GOODS", previewVariant: "reports" },
      ],
    },
  },
  properties: {
    id: "properties",
    meta: {
      title: "Real Estate Billing Software for Property Businesses | Vinimay",
      description: "Organize property and buyer details, record transactions and payments, and prepare customer invoices and receipts with Vinimay.",
      keywords: ["real estate billing software", "property business invoicing", "builder billing software", "property transaction records"],
    },
    hero: {
      badge: "Real Estate, Builders & Properties",
      title: "Property transaction records and buyer billing",
      lead: "Keep property, buyer and transaction details organized, record payments, and prepare clear billing documents for your customers.",
      trustChips: ["Property and buyer records", "Transaction and payment details", "Customer billing"],
      windowSubtitle: "/ Properties Module",
      badgeCode: "PROP-UNIT-402",
      customerName: "Aman Heights Luxury Towers",
      customerGstin: "Transaction recorded",
      chips: ["Property details added", "Buyer selected", "Transaction recorded", "Bill prepared"],
    },
    capabilities: {
      headline: "Keep property transactions and billing organized",
      items: [
        { number: "01", title: "Record property details", description: "Keep the relevant property or unit information with its customer transaction." },
        { number: "02", title: "Maintain buyer records", description: "Organize customer details and related transactions in one place." },
        { number: "03", title: "Record payments", description: "Keep payment information alongside the buyer and transaction records." },
        { number: "04", title: "Prepare customer bills", description: "Create billing documents from the transaction details you have recorded." },
      ],
    },
    workflow: {
      titlePrefix: "How property billing works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Record the property and buyer details, add transaction information, and prepare the bill.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "PROPERTY", title: "Add property details", category: "PROPERTY OR UNIT INFORMATION", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "BUYER", title: "Select or add the customer", category: "BUYER DETAILS", previewVariant: "parties" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "TRANSACTION", title: "Record transaction and payment details", category: "SALE / PAYMENT INFORMATION", previewVariant: "inventory" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "REVIEW", title: "Review buyer and property details", category: "CHECK TRANSACTION DETAILS", previewVariant: "reports" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "BILLING", title: "Prepare and save the customer bill", category: "PROPERTY TRANSACTION RECORD", previewVariant: "billing" },
      ],
    },
  },

  restaurant: {
    id: "restaurant",
    meta: {
      title: "Restaurant Billing Software for Cafes & Food Businesses | Vinimay",
      description: "Record food and beverage sales, manage customer bills and keep product and transaction records organized with Vinimay.",
      keywords: ["restaurant billing software", "cafe billing software", "food business invoicing", "restaurant sales records"],
    },
    hero: {
      badge: "Restaurants, Cafes & Food Outlets",
      title: "Restaurant sales and billing, kept together",
      lead: "Record the items sold, prepare customer bills and keep sales and product records organized for your restaurant or cafe.",
      trustChips: ["Itemized sales bills", "Product records", "Organized transaction history"],
      windowSubtitle: "/ Restaurant POS Terminal",
      badgeCode: "TABLE-04",
      customerName: "Dine-in Order (Table 4)",
      customerGstin: "Sale recorded",
      chips: ["Customer selected", "Items added", "Bill reviewed", "Sale recorded"],
    },
    capabilities: {
      headline: "Support everyday restaurant billing",
      items: [
        { number: "01", title: "Record items sold", description: "Add menu products and quantities to the customer transaction." },
        { number: "02", title: "Prepare customer bills", description: "Review items and applicable charges before saving the bill." },
        { number: "03", title: "Keep product records", description: "Maintain the product details used when recording sales." },
        { number: "04", title: "Review sales transactions", description: "Find customer bills and sales records when you need them." },
      ],
    },
    workflow: {
      titlePrefix: "How restaurant billing works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Add the items sold, review the bill, and keep the transaction with your sales records.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "ORDER", title: "Start a customer transaction", category: "CUSTOMER / SALE DETAILS", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "ITEMS", title: "Add food and beverage items", category: "PRODUCTS AND QUANTITIES", previewVariant: "inventory" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "BILL", title: "Review the bill", category: "ITEMS AND APPLICABLE CHARGES", previewVariant: "billing" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "BILL", title: "Prepare the customer bill", category: "ITEMS AND APPLICABLE CHARGES", previewVariant: "billing" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "SAVE", title: "Save the customer sale", category: "CUSTOMER BILL AND SALES RECORD", previewVariant: "reports" },
      ],
    },
  },

  gyms: {
    id: "gyms",
    meta: {
      title: "Gym Membership Billing & Member Records Software | Vinimay",
      description: "Organize member and plan details, record membership payments and create customer bills for gyms and fitness businesses with Vinimay.",
      keywords: ["gym billing software", "gym membership billing", "fitness member records", "gym payment tracking"],
    },
    hero: {
      badge: "Gyms, Fitness Clubs & Studios",
      title: "Member records and membership billing",
      lead: "Keep member and plan details together, record payments and prepare clear bills for memberships and fitness services.",
      trustChips: ["Member and plan records", "Membership payment tracking", "Customer bills"],
      windowSubtitle: "/ Gym Front Desk Terminal",
      badgeCode: "GYM-MEM-108",
      customerName: "Vikram Malhotra (Member #108)",
      customerGstin: "Membership transaction recorded",
      chips: ["Member selected", "Plan details added", "Payment recorded", "Bill prepared"],
    },
    capabilities: {
      headline: "Keep membership information and billing connected",
      items: [
        { number: "01", title: "Organize member records", description: "Keep customer details available alongside membership transactions." },
        { number: "02", title: "Record plan details", description: "Add the membership or service details relevant to each customer bill." },
        { number: "03", title: "Track payments", description: "Record payments and review outstanding customer balances." },
        { number: "04", title: "Prepare membership bills", description: "Create and save billing documents for membership and fitness services." },
      ],
    },
    workflow: {
      titlePrefix: "How membership billing works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Add a member and plan, record the transaction, and keep payment details organized.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "MEMBER", title: "Add or select a member", category: "CUSTOMER DETAILS", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "PLAN", title: "Enter membership details", category: "PLAN / SERVICE INFORMATION", previewVariant: "inventory" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "PAYMENT", title: "Record the transaction and payment", category: "BILLING DETAILS", previewVariant: "billing" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "BILL", title: "Prepare the membership bill", category: "PLAN AND BILLING DETAILS", previewVariant: "billing" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "SAVE", title: "Save the membership transaction", category: "MEMBER BILL AND PAYMENT RECORD", previewVariant: "reports" },
      ],
    },
  },

  kirana: {
    id: "kirana",
    meta: {
      title: "Grocery Billing Software with Stock & Customer Records | Vinimay",
      description: "Create itemized grocery bills, record purchases and product quantities, and keep customer balances organized with Vinimay.",
      keywords: ["grocery billing software", "kirana billing software", "grocery stock tracking", "customer khata billing"],
    },
    hero: {
      badge: "Kirana, Grocery & Supermarkets",
      title: "Grocery billing with product and customer records",
      lead: "Create itemized bills, record product quantities and purchases, and keep customer transaction details organized at the counter.",
      trustChips: ["Itemized counter bills", "Product and purchase records", "Customer balances"],
      windowSubtitle: "/ Retail Counter POS",
      badgeCode: "POS-GROC-42",
      customerName: "Walk-in Customer (Counter 1)",
      customerGstin: "Counter sale recorded",
      chips: ["Products selected", "Quantities entered", "Customer details added", "Bill prepared"],
    },
    capabilities: {
      headline: "Make daily grocery billing easier to manage",
      items: [
        { number: "01", title: "Add products to a bill", description: "Select products and enter quantities to prepare an itemized customer bill." },
        { number: "02", title: "Record purchases and stock", description: "Keep purchase transactions and product quantities together in your records." },
        { number: "03", title: "Track customer balances", description: "Record customer payments and review outstanding amounts." },
        { number: "04", title: "Review sales records", description: "Find past bills and transaction details when you need them." },
      ],
    },
    workflow: {
      titlePrefix: "How grocery billing works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Add items and quantities, complete the bill, and keep the customer transaction on record.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "CUSTOMER", title: "Select or add a customer", category: "CUSTOMER DETAILS", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "ITEMS", title: "Add grocery products and quantities", category: "PRODUCTS / QUANTITIES", previewVariant: "inventory" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "BILL", title: "Review items and total", category: "BILLING DETAILS", previewVariant: "billing" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "BILL", title: "Prepare the customer bill", category: "PRODUCTS / QUANTITIES / TOTAL", previewVariant: "billing" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "SAVE", title: "Save the customer sale", category: "BILL AND SALES RECORD", previewVariant: "reports" },
      ],
    },
  },

  trading: {
    id: "trading",
    meta: {
      title: "Wholesale & Trading Billing Software | Vinimay",
      description: "Create GST and non-GST sales bills, record supplier purchases, and keep customer, supplier and product records organized with Vinimay.",
      keywords: ["wholesale billing software", "trading accounting software", "B2B invoicing software", "supplier purchase records"],
    },
    hero: {
      badge: "Wholesale & B2B Trading",
      title: "Wholesale billing and business records in one place",
      lead: "Create customer invoices, record supplier purchases and keep product and party transaction details organized for your trading business.",
      trustChips: ["Customer sales bills", "Supplier purchase records", "Party and product details"],
      windowSubtitle: "/ Wholesale Trading Desk",
      badgeCode: "INV-B2B-104",
      customerName: "Mahalaxmi Trading Co.",
      customerGstin: "Sales transaction recorded",
      chips: ["Party selected", "Products added", "Tax details reviewed", "Invoice prepared"],
    },
    capabilities: {
      headline: "Manage sales, purchases and party records",
      items: [
        { number: "01", title: "Create customer invoices", description: "Record products, quantities and applicable taxes on sales bills." },
        { number: "02", title: "Record supplier purchases", description: "Keep purchase transactions and supplier details organized." },
        { number: "03", title: "Track customer and supplier balances", description: "Record payments and review outstanding party balances." },
        { number: "04", title: "Keep product records current", description: "Review product and transaction information alongside your sales and purchases." },
      ],
    },
    workflow: {
      titlePrefix: "How wholesale billing works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Record a purchase or sale, add the relevant party and product details, and save the transaction.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "PARTY", title: "Select a customer or supplier", category: "PARTY DETAILS", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "PRODUCTS", title: "Add products and quantities", category: "ITEMS / QUANTITIES", previewVariant: "inventory" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "BILL", title: "Review tax and transaction details", category: "GST / NON-GST BILLING", previewVariant: "billing" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "INVOICE", title: "Prepare the customer invoice", category: "REVIEW AND SAVE THE BILL", previewVariant: "billing" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "SAVE", title: "Save the sales transaction", category: "INVOICE AND PARTY RECORD", previewVariant: "reports" },
      ],
    },
  },

  service: {
    id: "service",
    meta: {
      title: "Service Business Billing Software | Vinimay",
      description: "Create invoices for services, record service and customer details, and keep related product charges and payments organized with Vinimay.",
      keywords: ["service billing software", "service invoice software", "consulting billing software", "repair service invoicing"],
    },
    hero: {
      badge: "Services, Consulting & Maintenance",
      title: "Service billing with customer and transaction records",
      lead: "Record the services provided, add relevant charges and prepare a customer invoice with related transaction details in one place.",
      trustChips: ["Service line items", "Customer transaction records", "Service invoices"],
      windowSubtitle: "/ Service Billing Desk",
      badgeCode: "SRV-2026",
      customerName: "Apex Technical Services",
      customerGstin: "Service transaction recorded",
      chips: ["Customer selected", "Service described", "Charges entered", "Invoice prepared"],
    },
    capabilities: {
      headline: "Keep service details and billing together",
      items: [
        { number: "01", title: "Record the service provided", description: "Add a clear description of the work or service to the customer transaction." },
        { number: "02", title: "Enter service charges", description: "Record the agreed rate and quantity for the service." },
        { number: "03", title: "Add related products", description: "Include relevant products or parts on the transaction when needed." },
        { number: "04", title: "Create a customer invoice", description: "Review the service and product details, then prepare the bill." },
      ],
    },
    workflow: {
      titlePrefix: "How service billing works",
      handwrittenScript: "in 5 steps",
      titleSuffix: "",
      subtitle: "Add the customer and service details, enter charges, and prepare the invoice.",
      steps: [
        { id: "Step-1", badgeTime: "Step 1", badgeTag: "CUSTOMER", title: "Select or add a customer", category: "CUSTOMER DETAILS", previewVariant: "catalog" },
        { id: "Step-2", badgeTime: "Step 2", badgeTag: "SERVICE", title: "Describe the service", category: "SERVICE DETAILS", previewVariant: "inventory" },
        { id: "Step-3", badgeTime: "Step 3", badgeTag: "CHARGES", title: "Add rates and related products", category: "SERVICE / PRODUCT CHARGES", previewVariant: "parties" },
        { id: "Step-4", badgeTime: "Step 4", badgeTag: "REVIEW", title: "Review the service invoice", category: "SERVICE / PRODUCT CHARGES", previewVariant: "billing" },
        { id: "Step-5", badgeTime: "Step 5", badgeTag: "SAVE", title: "Save the customer transaction", category: "SERVICE INVOICE AND CUSTOMER RECORD", previewVariant: "reports" },
      ],
    },
  },
};

// Aliases for alternate URL slugs
INDUSTRY_PAGES["restaurants"] = INDUSTRY_PAGES["restaurant"];
INDUSTRY_PAGES["transport"] = INDUSTRY_PAGES["transportation"];
INDUSTRY_PAGES["gym"] = INDUSTRY_PAGES["gyms"];
INDUSTRY_PAGES["fitness"] = INDUSTRY_PAGES["gyms"];
INDUSTRY_PAGES["travel"] = INDUSTRY_PAGES["travels"];
