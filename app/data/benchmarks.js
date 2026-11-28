// Official US benchmarks for Copper Jar. Each record is a published figure
// fetched on 2026-11-28 (UTC) from the source named on that record.
// Example-household amounts are in household.js and are not statistics.
// CPI 12-month rates below are computed from published CPI-U index levels
// (not seasonally adjusted). The October 2026 CPI news release did not
// publish most 12-month changes, because October 2025 indexes were not
// collected during a lapse in appropriations.

export const BENCHMARKS = [
  {
    id: "ces-income-before-tax",
    label: "Average income before taxes",
    value: 110847,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "News release USDL-26-1619, October 29, 2026. Up 6.4 percent from $104,207 in 2024."
  },
  {
    id: "ces-total-spending",
    label: "Average annual expenditures",
    value: 81905,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 4.3 percent from $78,527 in 2024. All consumer units."
  },
  {
    id: "ces-food",
    label: "Average spending on food",
    value: 10633,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 4.6 percent from 2024. 13.0 percent of total spending."
  },
  {
    id: "ces-food-at-home",
    label: "Average spending on food at home",
    value: 6491,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 4.3 percent from 2024. About $541 a month for the average consumer unit, which is smaller than a family of four."
  },
  {
    id: "ces-food-away",
    label: "Average spending on food away from home",
    value: 4142,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 5.0 percent from 2024."
  },
  {
    id: "ces-housing",
    label: "Average spending on housing",
    value: 27790,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 5.8 percent from 2024. 33.9 percent of total spending. Includes shelter, utilities, operations, supplies, and furnishings."
  },
  {
    id: "ces-utilities",
    label: "Average spending on utilities, fuels, and public services",
    value: 4931,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 4.1 percent from 2024. A component of housing, not an extra category on top of it."
  },
  {
    id: "ces-apparel",
    label: "Average spending on apparel and services",
    value: 2010,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 0.4 percent from 2024."
  },
  {
    id: "ces-transport",
    label: "Average spending on transportation",
    value: 13492,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 1.3 percent from 2024. 16.5 percent of total spending. Gasoline and other fuels were $2,503, down 5.4 percent."
  },
  {
    id: "ces-healthcare",
    label: "Average spending on healthcare",
    value: 6470,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 4.4 percent from 2024. Includes health insurance ($4,310), medical services, drugs, and supplies."
  },
  {
    id: "ces-entertainment",
    label: "Average spending on entertainment",
    value: 4084,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 13.2 percent from 2024."
  },
  {
    id: "ces-education",
    label: "Average spending on education",
    value: 1583,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 0.9 percent from 2024."
  },
  {
    id: "ces-cash-contributions",
    label: "Average cash contributions",
    value: 2237,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Down 2.4 percent from 2024. Cash contributions to persons and organizations outside the consumer unit."
  },
  {
    id: "ces-insurance-pensions",
    label: "Average spending on personal insurance and pensions",
    value: 10175,
    unit: "USD per consumer unit per year",
    period: "2025",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Surveys",
    source_url: "https://www.bls.gov/news.release/cesan.nr0.htm",
    note: "Up 3.9 percent from 2024. 12.4 percent of total spending. Includes life insurance and retirement contributions such as payroll deductions."
  },
  {
    id: "cpi-all-items",
    label: "CPI-U all items, 12-month change",
    value: 3.7,
    unit: "percent",
    period: "12 months ended September 2026",
    source: "U.S. Bureau of Labor Statistics, Consumer Price Index",
    source_url: "https://www.bls.gov/news.release/cpi.nr0.htm",
    note: "Computed from CPI-U index levels CUUR0000SA0: 336.940 in September 2026 and 324.800 in September 2025. BLS did not publish an October 2026 12-month change. October 2026 index level was 337.511."
  },
  {
    id: "cpi-food-at-home",
    label: "CPI-U food at home, 12-month change",
    value: 1.8,
    unit: "percent",
    period: "12 months ended September 2026",
    source: "U.S. Bureau of Labor Statistics, Consumer Price Index",
    source_url: "https://www.bls.gov/news.release/cpi.nr0.htm",
    note: "Computed from CUUR0000SAF11: 321.758 in September 2026 and 316.042 in September 2025."
  },
  {
    id: "cpi-food-away",
    label: "CPI-U food away from home, 12-month change",
    value: 3.5,
    unit: "percent",
    period: "12 months ended September 2026",
    source: "U.S. Bureau of Labor Statistics, Consumer Price Index",
    source_url: "https://www.bls.gov/news.release/cpi.nr0.htm",
    note: "Computed from CUUR0000SEFV: 398.783 in September 2026 and 385.451 in September 2025."
  },
  {
    id: "cpi-energy",
    label: "CPI-U energy, 12-month change",
    value: 20.4,
    unit: "percent",
    period: "12 months ended September 2026",
    source: "U.S. Bureau of Labor Statistics, Consumer Price Index",
    source_url: "https://www.bls.gov/news.release/cpi.nr0.htm",
    note: "Computed from CUUR0000SA0E: 341.573 in September 2026 and 283.589 in September 2025."
  },
  {
    id: "cpi-electricity",
    label: "CPI-U electricity, 12-month change",
    value: 4.4,
    unit: "percent",
    period: "12 months ended September 2026",
    source: "U.S. Bureau of Labor Statistics, Consumer Price Index",
    source_url: "https://www.bls.gov/news.release/cpi.nr0.htm",
    note: "Computed from CUUR0000SEHF01: 309.852 in September 2026 and 296.887 in September 2025."
  },
  {
    id: "cpi-gasoline",
    label: "CPI-U gasoline (all types), 12-month change",
    value: 37.4,
    unit: "percent",
    period: "12 months ended October 2026",
    source: "U.S. Bureau of Labor Statistics, Consumer Price Index",
    source_url: "https://www.bls.gov/news.release/cpi.nr0.htm",
    note: "Computed from CUUR0000SETB01: 380.510 in October 2026 and 277.021 in October 2025. Both months were published for this series. The September 2026 12-month change on the same series was 34.2 percent."
  },
  {
    id: "cpi-shelter",
    label: "CPI-U shelter, 12-month change",
    value: 3.2,
    unit: "percent",
    period: "12 months ended September 2026",
    source: "U.S. Bureau of Labor Statistics, Consumer Price Index",
    source_url: "https://www.bls.gov/news.release/cpi.nr0.htm",
    note: "Computed from CUUR0000SAH1: 432.092 in September 2026 and 418.598 in September 2025."
  },
  {
    id: "cpi-motor-insurance",
    label: "CPI-U motor vehicle insurance, 12-month change",
    value: -5.0,
    unit: "percent",
    period: "12 months ended September 2026",
    source: "U.S. Bureau of Labor Statistics, Consumer Price Index",
    source_url: "https://www.bls.gov/news.release/cpi.nr0.htm",
    note: "Computed from CUUR0000SETE: 846.102 in September 2026 and 890.473 in September 2025."
  },
  {
    id: "cpi-medical",
    label: "CPI-U medical care, 12-month change",
    value: 1.5,
    unit: "percent",
    period: "12 months ended September 2026",
    source: "U.S. Bureau of Labor Statistics, Consumer Price Index",
    source_url: "https://www.bls.gov/news.release/cpi.nr0.htm",
    note: "Computed from CUUR0000SAM: 593.651 in September 2026 and 584.858 in September 2025."
  },
  {
    id: "usda-thrifty-family4",
    label: "USDA Thrifty Food Plan, reference family of four",
    value: 1024.60,
    unit: "USD per month",
    period: "October 2026",
    source: "U.S. Department of Agriculture, Thrifty Food Plan",
    source_url: "https://www.fns.usda.gov/sites/default/files/resource-files/CostofFoodOct2026Thrifty.pdf",
    note: "Official reference-family total: one male and one female age 20-50 and two children ages 6-8 and 9-11. Weekly cost $236.50. All meals and snacks at home. Issued November 2026."
  },
  {
    id: "usda-low-family4",
    label: "USDA Low-Cost Food Plan, family of four",
    value: 1129.00,
    unit: "USD per month",
    period: "October 2026",
    source: "U.S. Department of Agriculture, Low-Cost, Moderate-Cost, and Liberal Food Plans",
    source_url: "https://www.fns.usda.gov/sites/default/files/resource-files/CostofFoodOct2026LowModLib.pdf",
    note: "Sum of published monthly costs for a 4-person household: female 19-50 $277.00, male 19-50 $318.50, child 6-8 $262.10, child 9-11 $271.40. No household-size adjustment. Issued November 2026."
  },
  {
    id: "usda-moderate-family4",
    label: "USDA Moderate-Cost Food Plan, family of four",
    value: 1392.70,
    unit: "USD per month",
    period: "October 2026",
    source: "U.S. Department of Agriculture, Low-Cost, Moderate-Cost, and Liberal Food Plans",
    source_url: "https://www.fns.usda.gov/sites/default/files/resource-files/CostofFoodOct2026LowModLib.pdf",
    note: "Sum of published monthly costs: female 19-50 $337.00, male 19-50 $398.90, child 6-8 $305.60, child 9-11 $351.20."
  },
  {
    id: "usda-liberal-family4",
    label: "USDA Liberal Food Plan, family of four",
    value: 1684.60,
    unit: "USD per month",
    period: "October 2026",
    source: "U.S. Department of Agriculture, Low-Cost, Moderate-Cost, and Liberal Food Plans",
    source_url: "https://www.fns.usda.gov/sites/default/files/resource-files/CostofFoodOct2026LowModLib.pdf",
    note: "Sum of published monthly costs: female 19-50 $430.20, male 19-50 $486.80, child 6-8 $357.80, child 9-11 $409.80."
  },
  {
    id: "eia-electricity-residential",
    label: "Average residential electricity price",
    value: 18.17,
    unit: "cents per kilowatthour",
    period: "September 2026",
    source: "U.S. Energy Information Administration, Electric Power Monthly Table 5.6.A",
    source_url: "https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a",
    note: "U.S. total, residential end-use sector. September 2025 was 18.05 cents. Data for September 2026, released November 24, 2026. 2026 values are preliminary."
  },
  {
    id: "eia-gasoline-regular",
    label: "U.S. regular gasoline retail price",
    value: 3.642,
    unit: "USD per gallon, including taxes",
    period: "week of November 23, 2026",
    source: "U.S. Energy Information Administration, Gasoline and Diesel Fuel Update",
    source_url: "https://www.eia.gov/petroleum/gasdiesel/",
    note: "U.S. regular grade, all formulations. Weekly series released November 24, 2026. Prior week (November 16) was $3.805."
  },
  {
    id: "fdic-savings",
    label: "National average savings rate",
    value: 0.39,
    unit: "percent",
    period: "November 16, 2026",
    source: "Federal Deposit Insurance Corporation, National Rates and Rate Caps",
    source_url: "https://www.fdic.gov/national-rates-and-rate-caps",
    note: "National deposit rate for savings, $2,500 product tier. Rate cap on the same date was 4.63 percent. Rates reflect institution data through the prior month-end."
  },
  {
    id: "fdic-money-market",
    label: "National average money market rate",
    value: 0.64,
    unit: "percent",
    period: "November 16, 2026",
    source: "Federal Deposit Insurance Corporation, National Rates and Rate Caps",
    source_url: "https://www.fdic.gov/national-rates-and-rate-caps",
    note: "Average of the $10,000 and $100,000 product tiers."
  },
  {
    id: "fdic-cd-12-month",
    label: "National average 12-month CD rate",
    value: 1.81,
    unit: "percent",
    period: "November 16, 2026",
    source: "Federal Deposit Insurance Corporation, National Rates and Rate Caps",
    source_url: "https://www.fdic.gov/national-rates-and-rate-caps",
    note: "Average of the $10,000 and $100,000 product tiers. National rate cap for a 12-month CD was 5.98 percent."
  },
  {
    id: "irs-401k-deferral",
    label: "401(k) employee elective deferral limit",
    value: 24500,
    unit: "USD per year",
    period: "tax year 2026",
    source: "Internal Revenue Service, IR-2025-111",
    source_url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500",
    note: "Announced November 13, 2025. Applies to 401(k), 403(b), most governmental 457 plans, and the Thrift Savings Plan. Up from $23,500 in 2025. Catch-up for age 50 and over is a separate $8,000."
  },
  {
    id: "irs-ira-limit",
    label: "IRA contribution limit",
    value: 7500,
    unit: "USD per year",
    period: "tax year 2026",
    source: "Internal Revenue Service, IR-2025-111",
    source_url: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500",
    note: "Traditional and Roth IRA annual contribution limit. Up from $7,000 in 2025. Catch-up for age 50 and over is $1,100."
  },
  {
    id: "irs-hsa-self",
    label: "HSA contribution limit, self-only coverage",
    value: 4400,
    unit: "USD per year",
    period: "calendar year 2026",
    source: "Internal Revenue Service, Revenue Procedure 2025-19",
    source_url: "https://www.irs.gov/irb/2025-21_IRB",
    note: "Annual limitation under section 223(b)(2)(A). Also printed on the 2026 Form 8889. Age 55 and over may contribute an additional $1,000."
  },
  {
    id: "irs-hsa-family",
    label: "HSA contribution limit, family coverage",
    value: 8750,
    unit: "USD per year",
    period: "calendar year 2026",
    source: "Internal Revenue Service, Revenue Procedure 2025-19",
    source_url: "https://www.irs.gov/irb/2025-21_IRB",
    note: "Annual limitation under section 223(b)(2)(B)."
  },
  {
    id: "hhs-poverty-4",
    label: "HHS poverty guideline, household of four",
    value: 33000,
    unit: "USD per year",
    period: "2026",
    source: "U.S. Department of Health and Human Services, Poverty Guidelines",
    source_url: "https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines",
    note: "48 contiguous states and the District of Columbia. One person is $15,960. Each additional person after eight adds $5,680. The 2026 guidelines used 11 months of 2025 CPI-U because October 2025 was not published."
  },
  {
    id: "fed-credit-card-apr",
    label: "Credit card interest rate, accounts assessed interest",
    value: 22.36,
    unit: "percent APR",
    period: "2026 Q3",
    source: "Federal Reserve Board, G.19 Consumer Credit",
    source_url: "https://www.federalreserve.gov/releases/g19/current/",
    note: "Commercial bank credit card plans, accounts assessed interest. Not seasonally adjusted. Release dated November 6, 2026. The quarter's rate is the August observation; September is not surveyed."
  },
];
