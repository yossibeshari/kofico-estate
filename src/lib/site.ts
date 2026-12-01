export const SITE_NAME = "KofiCo Estate";
export const PHONE_DISPLAY = "(347) 709-3390";
export const PHONE_HREF = "tel:+13477093390";
export const EMAIL = "offers@koficoestate.com";
export const EMAIL_HREF = "mailto:offers@koficoestate.com";

/** The site does not publish a street address. Legal pages show this until the owner supplies one. */
export const STREET_ADDRESS_PLACEHOLDER =
  "[Street address not published — replace with the business mailing address]";

export const HOURS = [
  { days: "Monday – Friday", time: "9:00 a.m. – 6:00 p.m." },
  { days: "Saturday", time: "By appointment" },
  { days: "Sunday", time: "Closed" },
] as const;

export const nav = [
  { to: "/how-it-works", label: "How It Works" },
  { to: "/areas", label: "Areas" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export const btnPrimary =
  "inline-flex min-h-11 items-center justify-center rounded-md bg-navy px-5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

export const btnSecondary =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-navy/20 bg-transparent px-5 text-sm font-medium text-navy transition-colors duration-200 hover:border-navy hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

export const btnOnDark =
  "inline-flex min-h-11 items-center justify-center rounded-md bg-paper px-5 text-sm font-medium text-navy transition-colors duration-200 hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep";

export const btnGhostOnDark =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-paper/30 px-5 text-sm font-medium text-paper transition-colors duration-200 hover:border-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep";

export const fieldClass =
  "h-12 w-full rounded-md border border-line bg-paper px-3 text-base text-ink transition-colors duration-200 placeholder:text-muted focus:border-navy focus:outline-none focus:ring-2 focus:ring-gold/50";

export const propertyTypes = [
  "Single Family",
  "Townhouse",
  "2–4 Family",
  "Multi-Family",
  "Condo",
  "Other",
] as const;

export const conditions = [
  "Excellent",
  "Good",
  "Needs Work",
  "Needs Major Repairs",
] as const;

export const contactMethods = ["Phone", "Email", "Text"] as const;

export const boroughs = [
  {
    id: "brooklyn",
    name: "Brooklyn",
    image: "/images/brooklyn-row.jpg",
    imageAlt: "A row of Brooklyn brownstone townhouses in late-afternoon light",
    width: 1600,
    height: 1067,
    lede: "Brownstones, two-families, and mixed blocks from the north side down to the water. This is where most of our purchases happen.",
    groups: [
      {
        name: "North & Northwest",
        places: [
          "Williamsburg",
          "Greenpoint",
          "Bushwick",
          "Bedford-Stuyvesant",
          "Clinton Hill",
          "Fort Greene",
          "Downtown Brooklyn",
          "Brooklyn Heights",
          "Prospect Heights",
        ],
      },
      {
        name: "Central",
        places: [
          "Crown Heights",
          "Prospect-Lefferts Gardens",
          "Flatbush",
          "East Flatbush",
          "Midwood",
          "Kensington",
          "Windsor Terrace",
          "Park Slope",
        ],
      },
      {
        name: "East",
        places: ["East New York", "Brownsville", "Canarsie", "Cypress Hills"],
      },
      {
        name: "South & Southwest",
        places: [
          "Sunset Park",
          "Bay Ridge",
          "Bensonhurst",
          "Borough Park",
          "Dyker Heights",
          "Sheepshead Bay",
          "Gravesend",
          "Coney Island",
          "Brighton Beach",
          "Marine Park",
        ],
      },
    ],
  },
  {
    id: "queens",
    name: "Queens",
    image: "/images/queens-block.jpg",
    imageAlt: "Brick houses along a tree-lined Queens residential block",
    width: 1600,
    height: 1067,
    lede: "One- and two-family houses, small apartment buildings, and quieter residential blocks. We buy across the borough, not only the neighborhoods closest to Manhattan.",
    groups: [
      {
        name: "West",
        places: [
          "Long Island City",
          "Astoria",
          "Sunnyside",
          "Woodside",
          "Jackson Heights",
          "Elmhurst",
          "Corona",
          "East Elmhurst",
        ],
      },
      {
        name: "Central & Northeast",
        places: [
          "Forest Hills",
          "Rego Park",
          "Kew Gardens",
          "Ridgewood",
          "Middle Village",
          "Glendale",
          "Flushing",
          "Fresh Meadows",
          "Bayside",
        ],
      },
      {
        name: "South & Southeast",
        places: [
          "Jamaica",
          "Jamaica Estates",
          "St. Albans",
          "Hollis",
          "Queens Village",
          "Cambria Heights",
          "Laurelton",
          "Rosedale",
          "Springfield Gardens",
          "Richmond Hill",
          "South Ozone Park",
          "Ozone Park",
          "Howard Beach",
          "Far Rockaway",
          "Rockaway Beach",
        ],
      },
    ],
  },
] as const;

export const citywide = [
  {
    name: "The Bronx",
    note: "Houses and small buildings, reviewed when the condition and timeline are a fit.",
  },
  {
    name: "Manhattan",
    note: "Select townhouses and condos. Co-ops depend on what the building allows.",
  },
  {
    name: "Staten Island",
    note: "Detached homes and two-families, when a direct sale is simpler than listing.",
  },
] as const;

export const benefits = [
  {
    title: "Sell as-is",
    body: "No repairs, painting, cleaning, or staging. Condition is reflected in the price, not in a project list for you.",
  },
  {
    title: "No commission to us",
    body: "We are the buyer, not a listing brokerage. You do not pay KofiCo Estate a sales commission.",
  },
  {
    title: "A date you can plan around",
    body: "Many closings happen in one to three weeks. If you need longer to move or settle an estate, we can set that date.",
  },
  {
    title: "Cash, not a loan contingency",
    body: "The purchase is not waiting on a bank approval. That removes a common reason traditional deals fall through.",
  },
  {
    title: "Tenants can stay",
    body: "Occupied homes are fine to discuss. You do not have to deliver the property vacant unless you already planned to.",
  },
  {
    title: "One conversation",
    body: "No open houses and no string of showings. You talk with the buyer and decide if the offer works.",
  },
] as const;

export const steps = [
  {
    n: "01",
    title: "Tell us about the property",
    body: "Send the address, the property type, and a honest sense of condition. A few photos help, but you do not need an appraisal, a contractor, or a cleaned-out house to start.",
  },
  {
    n: "02",
    title: "We review and send an offer",
    body: "We look at location, condition, occupancy, and recent sales nearby, then give you a straightforward cash number. If a short walkthrough would make the offer more accurate, we will say so.",
  },
  {
    n: "03",
    title: "You choose whether to move ahead",
    body: "There is nothing to sign just to hear the number. If it works, we put the terms in writing. New York closings are usually handled with attorneys, and you should have your own lawyer review the contract.",
  },
  {
    n: "04",
    title: "Close and get paid",
    body: "We buy as-is, on the date we agreed. Mortgages, typical liens, and back taxes are usually paid from the sale proceeds at closing. You do not pay us a commission.",
  },
] as const;

export const expectations = [
  {
    title: "First contact",
    body: "Usually the same day or the next business day. A short call or email about the property, who lives there, and your timing. No sales appointment is required.",
  },
  {
    title: "The offer",
    body: "Often within a few days of the address and condition. It is our price to buy directly. It is not a formal appraisal and not a suggested listing price.",
  },
  {
    title: "Paperwork",
    body: "If you accept, the contract spells out price, closing date, and what is included. Have your attorney read it. We expect that.",
  },
  {
    title: "Closing",
    body: "Title is cleared, any mortgage is paid off, and funds are delivered. Many sellers close in 7 to 21 days. A later date is fine when you need one.",
  },
] as const;

export const faqs = [
  {
    q: "Do I have to repair the house before you buy it?",
    a: "No. We buy as-is. You do not need to repair, paint, clean, or stage. Needed work is part of how we price the offer, not a list of jobs you have to finish first.",
  },
  {
    q: "Are there fees or commissions?",
    a: "We do not charge a commission, and there is no fee to request an offer. In a New York sale you still typically pay your own attorney and customary seller costs, such as transfer taxes and any mortgage payoff. We walk through those before you decide, so the net number is clear.",
  },
  {
    q: "How fast can we close?",
    a: "Many sellers close in about 7 to 21 days after terms are agreed. If you need more time to move, settle an estate, or line up your next place, we can close later. The date is part of the agreement, not a surprise.",
  },
  {
    q: "What types of properties do you buy?",
    a: "Single-family homes, townhouses and brownstones, 2–4 family buildings, larger multi-family properties, and condos. Vacant, occupied, and inherited properties are all fine to discuss. Co-ops depend on the building’s rules.",
  },
  {
    q: "What if tenants are living there?",
    a: "Tell us. We can purchase with tenants in place and we do not ask you to relocate anyone before closing unless that is already your plan.",
  },
  {
    q: "What about violations, liens, or back taxes?",
    a: "Open violations and deferred maintenance do not automatically rule a property out. They affect the offer. Mortgages, liens, and back taxes are usually paid from sale proceeds at closing. Share what you know; title work covers the rest.",
  },
  {
    q: "Am I obligated to accept the offer?",
    a: "No. The offer is free and there is no obligation. If the number does not work for you, decline it. That is the end of the process.",
  },
  {
    q: "How do you decide the price?",
    a: "We look at the address, condition, occupancy, repair needs, and recent sales of similar properties. Photos or a brief visit make the number more accurate. You do not need an appraisal to start. The result is what we will pay for a direct purchase, which is usually less than a renovated home might bring on the open market.",
  },
  {
    q: "Will the offer be a lowball?",
    a: "You will get a number we can actually close on, explained in plain terms. It reflects repairs, time, and the convenience of skipping a listing. If your home is updated and you can wait for a traditional sale, listing may net more. Compare the offer with your other options before you decide.",
  },
  {
    q: "Do I need to empty the house?",
    a: "Not before we make an offer. If furniture or other items will be left behind, say so. We can often handle that as part of the purchase, and we will write down what is expected so there is no confusion later.",
  },
  {
    q: "Which areas do you cover?",
    a: "Our day-to-day focus is Brooklyn and Queens. We also review properties in the Bronx, Manhattan, and Staten Island when the situation fits. If you are just outside those areas, send the address and we will tell you directly whether we can help.",
  },
  {
    q: "What happens after I submit the form?",
    a: "We contact you by your preferred method, usually within one business day. We confirm a few details, then prepare an offer. You can also call (347) 709-3390 or email offers@koficoestate.com.",
  },
] as const;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  telephone: "+1-347-709-3390",
  email: EMAIL,
  areaServed: ["Brooklyn", "Queens", "New York City"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "New York",
    addressRegion: "NY",
    addressCountry: "US",
  },
  openingHours: "Mo-Fr 09:00-18:00",
  description:
    "KofiCo Estate is a direct cash buyer of houses in Brooklyn, Queens, and greater New York City.",
};
