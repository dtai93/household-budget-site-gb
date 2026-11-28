// Example household for Copper Jar. Not a statistic and not a survey average.
// The Okafor-Reyes family: two adults, two children (ages 7 and 10), a
// suburban US house. Nia works full time. Mateo works part time.
// The November 2026 plan is zero-based: category amounts sum to take-home.
// Groceries sit just above the USDA low-cost family-of-four plan. The card
// APR is an example rate set near the Fed G.19 figure, not that figure.
// Written 2026-11-28.

export const HOUSEHOLD = {
  id: "okafor-reyes",
  label: "Example household",
  name: "the Okafor-Reyes family",
  place: "suburban United States",
  adults: 2,
  children: 2,
  month: "2026-11",
  monthlyTakeHome: 6569,
  earners: [
    { name: "Nia Okafor", role: "full-time clinic operations", takeHome: 4926 },
    { name: "Mateo Reyes", role: "part-time library aide", takeHome: 1643 },
  ],
  note: "Take-home is after taxes, health premium, and Nia's pre-tax workplace retirement deferral. Those withheld amounts are not in this plan. The Roth IRA line is extra saving from take-home.",
  groups: [
    { id: "fixed", label: "Fixed bills" },
    { id: "everyday", label: "Everyday" },
    { id: "future", label: "Future you" },
    { id: "fun", label: "Fun & giving" },
  ],
  plan: [
    { id: "mortgage", label: "Mortgage (principal, interest, taxes, insurance)", group: "fixed", amount: 1864 },
    { id: "utilities", label: "Utilities (electric, gas, water)", group: "fixed", amount: 331 },
    { id: "car-insurance", label: "Car insurance", group: "fixed", amount: 196 },
    { id: "phone-internet", label: "Phone and internet", group: "fixed", amount: 157 },
    { id: "after-school", label: "After-school care", group: "fixed", amount: 360 },
    { id: "auto-loan", label: "Auto loan", group: "fixed", amount: 268 },
    { id: "groceries", label: "Groceries", group: "everyday", amount: 1140 },
    { id: "gasoline", label: "Gasoline", group: "everyday", amount: 328 },
    { id: "supplies", label: "Household supplies", group: "everyday", amount: 78 },
    { id: "health", label: "Out-of-pocket health", group: "everyday", amount: 126 },
    { id: "kids", label: "Kids and school", group: "everyday", amount: 185 },
    { id: "emergency", label: "Emergency fund", group: "future", amount: 350 },
    { id: "roth", label: "Roth IRA", group: "future", amount: 450 },
    { id: "repairs", label: "Repairs sinking fund", group: "future", amount: 110 },
    { id: "debt-paydown", label: "Credit card and dental plan", group: "future", amount: 226 },
    { id: "eating-out", label: "Eating out", group: "fun", amount: 188 },
    { id: "fun", label: "Fun and hobbies", group: "fun", amount: 122 },
    { id: "giving", label: "Giving", group: "fun", amount: 90 },
  ],
  bills: [
    { payee: "Northwind Mortgage", category: "mortgage", dueDay: 1, amount: 1864, autopay: true },
    { payee: "Duke Energy", category: "utilities", dueDay: 12, amount: 176, autopay: false },
    { payee: "Piedmont Gas", category: "utilities", dueDay: 20, amount: 71, autopay: false },
    { payee: "County Water Authority", category: "utilities", dueDay: 15, amount: 84, autopay: true },
    { payee: "Lumen Mutual", category: "car-insurance", dueDay: 22, amount: 196, autopay: true },
    { payee: "Harbor Mobile", category: "phone-internet", dueDay: 18, amount: 78, autopay: true },
    { payee: "Clearwave Internet", category: "phone-internet", dueDay: 8, amount: 79, autopay: true },
  ],
  goals: [
    {
      id: "emergency",
      label: "Emergency fund",
      target: 13500,
      saved: 4180,
      targetDate: "2029-02-01",
      note: "About three months of housing, utilities, insurance, phone, after-school, groceries, gasoline, and out-of-pocket health.",
    },
    {
      id: "roth-2026",
      label: "Roth IRA for 2026",
      target: 5400,
      saved: 4950,
      targetDate: "2026-12-15",
      note: "Example goal, under the $7,500 IRA limit. They are paying the card down before filling the limit.",
    },
    {
      id: "repairs",
      label: "Repair reserve",
      target: 2000,
      saved: 740,
      targetDate: "2027-11-01",
      note: "Tires, appliances, and a plumber visit. Fed by the repairs sinking fund.",
    },
  ],
  debts: [
    {
      id: "card",
      label: "Example Visa",
      balance: 3486,
      apr: 22.24,
      minimum: 89,
      dueDay: 26,
      note: "Example APR, set near the 22.36 percent Fed G.19 rate for accounts assessed interest. Not that national rate.",
    },
    {
      id: "auto",
      label: "Civic auto loan",
      balance: 9740,
      apr: 7.49,
      minimum: 268,
      dueDay: 9,
      note: "Example loan on the older car. The payment is its own plan line.",
    },
    {
      id: "dental",
      label: "Brightside Dental plan",
      balance: 640,
      apr: 0,
      minimum: 40,
      dueDay: 28,
      note: "In-office plan with no interest. Paid from the credit-card-and-dental line along with the card.",
    },
  ],
};
