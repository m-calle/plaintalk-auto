// Pilot shop profile. Hillcrest Auto Care is a fictional independent shop used for the pilot.
// Every price, policy and explanation the app shows comes from these knowledge base files.

export const SHOP = {
  name: "Hillcrest Auto Care",
  city: "Dallas, TX",
  phone: "(214) 555-0142",
  phoneHref: "tel:+12145550142",
  laborRate: 145, // dollars per hour
  hours: "Mon to Fri 7:30am to 6pm, Sat 8am to 2pm",
  advisor: "Dana",
  policies: [
    {
      id: "warranty",
      title: "Repair warranty",
      text: "Repairs come with a 3 year / 36,000 mile parts and labor warranty, honored at Hillcrest and at partner shops nationwide.",
    },
    {
      id: "diagnostic-fee",
      title: "Diagnostic fee",
      text: "Diagnostic time is $145 for the first hour. If you approve the repair it diagnosed, the fee is credited toward the repair.",
    },
    {
      id: "pricing",
      title: "How prices work",
      text: "Prices on the report include parts and labor at our posted rate of $145 per hour. Sales tax and shop supplies (capped at $35) are added at checkout. Prices are good for 30 days.",
    },
    {
      id: "approval",
      title: "Nothing happens without your approval",
      text: "We never start work you have not approved. You can approve all, some or none of the items. Declined items are noted on your record so we can remind you later.",
    },
    {
      id: "old-parts",
      title: "Your old parts",
      text: "Ask and we will set aside the old parts so you can see them, unless they are returned to the supplier for a core credit.",
    },
    {
      id: "rides",
      title: "Getting around while we work",
      text: "Free shuttle within 5 miles, and a waiting room with wifi. Same day work is usually done by 5pm if approved before noon.",
    },
    {
      id: "recalls",
      title: "Safety recalls",
      text: "Open safety recalls are repaired free by the vehicle maker's dealerships. Hillcrest cannot perform recall work, but we will flag any open recall we find and help you schedule it.",
    },
    {
      id: "payment",
      title: "Payment",
      text: "We accept cards, cash and checks, and offer 6 months no interest financing on repairs over $500 for approved customers.",
    },
  ],
};

export type ShopPolicy = (typeof SHOP.policies)[number];
