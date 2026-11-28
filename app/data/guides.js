// Short practical guides for a household budget. Written for Copper Jar.
// Each guide names the benchmark ids it relies on. Those ids are defined
// in benchmarks.js. The Okafor-Reyes figures used as a worked example are
// labelled as an example household, not as national averages.
// Written 2026-11-28.

export const GUIDES = [
  {
    id: "zero-based-30",
    title: "Build a zero-based budget in 30 minutes",
    benchmarkIds: ["ces-income-before-tax", "ces-total-spending", "ces-housing"],
    summary: "Give every take-home dollar a job so the plan equals income, then check the result against what US households actually spend.",
    steps: [
      "Write this month's take-home on one line. Use pay after tax and after anything already withheld, such as a workplace retirement deferral. Do not start from the national average income.",
      "List the bills that must leave before you choose anything else: housing, utilities, insurance, childcare, and debt minimums. Housing is the large piece for most households. In 2025 the average consumer unit spent $27,790 on housing, 33.9 percent of spending.",
      "Assign the rest in this order: groceries, transport, health, a transfer to savings, then fun and giving. Stop when the remaining dollars hit zero. If you are short, cut fun and then the flexible bills, not the minimums.",
      "The average consumer unit had $110,847 of income before taxes and spent $81,905 in 2025. That is a benchmark, not your budget. A one-earner-plus-part-time household will land lower, and that can still be a complete plan.",
    ],
  },
  {
    id: "emergency-fund",
    title: "Size an emergency fund from your own bills",
    benchmarkIds: ["ces-total-spending", "fdic-savings", "fdic-money-market"],
    summary: "A starter fund is one month of must-pay bills. A full fund is three months. Park it where you can reach it.",
    steps: [
      "Add the monthly amounts you cannot skip: housing, utilities, insurance, childcare, groceries, fuel, the debt minimums, and a small health buffer. Leave out eating out, hobbies, and extra debt payments.",
      "Multiply by one for the starter target and by three for the full target. The national spending average of $81,905 a year is about $6,826 a month, but that includes families of every size and a lot of spending you can pause. Use your list, not that average.",
      "Keep the cash in savings or a money market you can transfer from in a day. In the November 16, 2026 FDIC national rates, savings averaged 0.39 percent and money market accounts 0.64 percent. The point of this pile is that it is there, not that it earns much.",
      "Automate the monthly transfer on payday. If a month goes over, pause the transfer before you skip a minimum.",
    ],
  },
  {
    id: "sinking-funds",
    title: "Sinking funds for bills that are not monthly",
    benchmarkIds: ["ces-transport", "ces-apparel", "ces-insurance-pensions"],
    summary: "Divide a once-or-twice-a-year bill by the months until it is due, and move that amount every month.",
    steps: [
      "List the irregular bills you already know: car registration, tires, a plumber, gifts, school fees, and the annual slice of insurance that is not in the monthly premium.",
      "Divide each total by the number of months until you need it. A $480 tire set due in eight months is $60 a month. Put that transfer on the plan next to the regular bills.",
      "Transportation averaged $13,492 in 2025, and a large share of that is vehicles and repairs rather than this week's gasoline. Apparel averaged $2,010, which is mostly a few trips a year, not a weekly line. A sinking fund is how those yearly totals become a monthly plan.",
      "Personal insurance and pensions averaged $10,175. If a premium is withheld from pay, do not also budget it from take-home. If it is billed a few times a year, sink it.",
    ],
  },
  {
    id: "grocery-usda",
    title: "Cut the grocery bill using the USDA food plans",
    benchmarkIds: ["usda-thrifty-family4", "usda-low-family4", "usda-moderate-family4", "usda-liberal-family4", "cpi-food-at-home", "ces-food-at-home"],
    summary: "Pick a USDA plan level for a family of four, then shop the week to that number.",
    steps: [
      "For October 2026, USDA's food-at-home cost for a family of four (two adults and two children) was $1,024.60 on the Thrifty plan, $1,129.00 on the Low-Cost plan, $1,392.70 on the Moderate-Cost plan, and $1,684.60 on the Liberal plan. Every meal and snack is assumed to be cooked at home.",
      "Choose the lowest level you can shop without skipping meals. A first cut is usually from Liberal or Moderate down to Low-Cost, not from Low-Cost down to nothing.",
      "The BLS average for food at home was $6,491 in 2025, about $541 a month. That average consumer unit is smaller than a family of four, so it is the wrong target for this household. Use the USDA family figure.",
      "Food at home prices rose 1.8 percent in the 12 months ended September 2026. If last year's grocery number felt tight, add that much before you call the new plan a failure.",
    ],
  },
  {
    id: "snowball-avalanche",
    title: "Debt snowball and debt avalanche",
    benchmarkIds: ["fed-credit-card-apr", "fdic-cd-12-month"],
    summary: "Pay every minimum, then put the extra dollars on one debt. Avalanche picks the highest APR. Snowball picks the smallest balance.",
    steps: [
      "List each debt with its balance, APR, and minimum. Pay every minimum on time. The extra payment goes to only one debt.",
      "Avalanche sends the extra to the highest APR. In the 2026 third quarter, commercial bank credit cards that were assessed interest averaged 22.36 percent. A card near that rate costs more per dollar than a car loan or a zero-interest dental plan, so the card gets the extra payment.",
      "Snowball sends the extra to the smallest balance so a debt disappears sooner. Use it if a finished balance is what keeps you paying. The interest cost is higher than avalanche when the small balance is also the cheap rate.",
      "Do not park the extra payment in a 12-month CD while a card near 22 percent is open. The national average 12-month CD was 1.81 percent on November 16, 2026. The gap is the cost of waiting.",
    ],
  },
  {
    id: "holiday-plan",
    title: "A holiday spending plan",
    benchmarkIds: ["ces-cash-contributions", "ces-entertainment", "usda-moderate-family4"],
    summary: "Name the meals, gifts, and travel before November, divide by the months left, and stop when the fund is empty.",
    steps: [
      "Write three lists: gifts, the extra food, and travel or hosting. Put a dollar cap on each name. The cap is the plan, not a guess you raise at the register.",
      "Cash contributions averaged $2,237 in 2025, and entertainment averaged $4,084. Those are whole-year averages for all consumer units, not a holiday budget. A household that gives $90 a month is already near $1,000 a year before a December spike.",
      "If the holiday meals are cooked at home, the USDA moderate plan for a family of four was $1,392.70 in October 2026. A holiday week is not a reason to jump a whole plan level for the month. Add the special ingredients as their own line.",
      "Divide the total by the months until the week you spend it. Move that amount to a sinking fund each payday. When the fund is gone, the list is done.",
    ],
  },
  {
    id: "month-over",
    title: "What to do when a month goes over",
    benchmarkIds: ["cpi-gasoline", "cpi-electricity", "eia-gasoline-regular", "eia-electricity-residential"],
    summary: "Move dollars from a flexible line the same week. Do not pretend the plan still holds.",
    steps: [
      "On the day you notice, mark the categories that are already over and the ones that still have money. Eating out, hobbies, and the extra debt payment are the first places to take from. Minimums, rent or the mortgage, and utilities stay.",
      "Check whether the overage is a price change you should bake into next month. Gasoline prices rose 37.4 percent in the 12 months ended October 2026. The U.S. regular price for the week of November 23, 2026 was $3.642 a gallon. Electricity prices were up 4.4 percent over the year ended September 2026, and the average residential price that month was 18.17 cents per kilowatthour.",
      "If fuel or the power bill caused the miss, raise next month's line by the amount you actually paid and lower a flexible line by the same amount. The plan has to equal take-home again.",
      "If the miss was a one-time repair, pull it from the sinking fund if you have one. If you do not, pause the emergency-fund transfer for one month and refill it next month. Write down which rule you used so the next month is a choice, not a surprise.",
    ],
  },
  {
    id: "retirement-limits",
    title: "Where the 2026 retirement and HSA limits fit",
    benchmarkIds: ["irs-401k-deferral", "irs-ira-limit", "irs-hsa-self", "irs-hsa-family", "hhs-poverty-4"],
    summary: "Fill the match, then the high-interest debt, then the IRA. The IRS limits are ceilings, not targets you must hit this month.",
    steps: [
      "The 2026 employee elective deferral limit for a 401(k) is $24,500. Money withheld into that plan never shows up in take-home, so do not budget it a second time. Capture the employer match first if you are offered one. It is part of pay.",
      "The 2026 IRA limit is $7,500. A Roth contribution comes from take-home, so it needs its own line. A household paying a card near 22 percent can contribute less than the limit on purpose and send the difference to the card.",
      "An HSA, if you have a qualifying health plan, is capped at $4,400 for self-only coverage and $8,750 for family coverage in 2026. Payroll HSA deposits are like the 401(k): they are not in take-home. Deposits you make yourself are.",
      "The 2026 poverty guideline for a household of four in the 48 contiguous states and DC is $33,000. That figure is used for program eligibility. It is not a spending plan and it is not a target income.",
    ],
  },
];
