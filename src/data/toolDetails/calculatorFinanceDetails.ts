import type { ToolDetailContent } from '../toolDetails';

export const CALCULATOR_FINANCE_DETAILS: Record<string, ToolDetailContent> = {
  'percentage-calculator': {
    introduction:
      'The Percentage Calculator solves the three most frequent everyday percentage tasks in one screen: percentage of a number, share percentage between two values, and percentage increase or decrease.',
    howItWorks:
      'All three calculator rows evaluate independently as you type: Mode 1 multiplies (X / 100) by Y; Mode 2 divides X by Y and multiplies by 100 (guarding against Y = 0); Mode 3 divides (Final − Initial) by |Initial| × 100 (guarding against Initial = 0).',
    formula:
      'Mode 1: (X / 100) × Y | Mode 2: (X / Y) × 100 | Mode 3: ((To − From) / |From|) × 100',
    inputsGuide: [
      { field: 'Mode 1 (X% of Y)', explanation: 'Enter percentage X and base number Y to calculate the exact portion.' },
      { field: 'Mode 2 (X is what % of Y)', explanation: 'Enter part X and non-zero whole Y to find X as a percentage of Y.' },
      { field: 'Mode 3 (From -> To Change)', explanation: 'Enter non-zero starting value and ending value to measure percentage gain or drop.' },
    ],
    outputsGuide: [
      { output: 'Exact Numeric Result & Copy', explanation: 'Shows up to 4 clean decimal places with individual Copy buttons and clear zero-divisor alerts.' },
    ],
    examples: [
      {
        label: '15% of 240',
        input: 'X = 15%, Y = 240',
        output: '36',
      },
      {
        label: 'Growth from 120 to 150',
        input: 'From = 120, To = 150',
        output: '+25%',
      },
    ],
    features: [
      'Three independent percentage calculators visible together without tab switching',
      'Clear inline validation alerts when a whole or starting value is zero or non-numeric',
      'Individual copy buttons on every row',
    ],
    limitations: [
      'Percentage share (Mode 2) and change (Mode 3) cannot compute when the denominator (Y or Starting Value) equals zero.',
      'Outputs round cleanly to 4 decimal places for readability.',
    ],
    faqs: [
      {
        question: 'Why does percentage change fail if the starting value is 0?',
        answer: 'Measuring percentage growth from zero requires dividing by zero, which is mathematically undefined; enter any non-zero starting baseline instead.',
      },
      {
        question: 'Can I calculate percentages larger than 100%, such as 150% of 80?',
        answer: 'Yes. Percentages above 100% or negative percentages evaluate accurately across all three modes.',
      },
      {
        question: 'How does Mode 3 handle a decrease, such as dropping from 200 to 150?',
        answer: 'The result displays a negative sign (-25%) so decreases and increases are unmistakable.',
      },
      {
        question: 'Are trailing zeros stripped in outputs like 36.0000?',
        answer: 'Yes. Exact whole numbers render cleanly as integers and fractions trim redundant trailing zeros.',
      },
      {
        question: 'How should I calculate a multi-step retail discount with sales tax?',
        answer: 'While Mode 1 helps check a single percentage, use the dedicated Discount Calculator for price + discount + tax combined.',
      },
    ],
  },
  'reading-time-calculator': {
    introduction:
      'The Reading Time Calculator estimates how long an article, blog post, or speech will take based on your word count or pasted draft and customizable words-per-minute (WPM) pace.',
    howItWorks:
      'In Paste Text mode, words split across whitespace; in Direct Word Count mode, any positive integer is accepted directly. Total minutes equal Words ÷ Selected WPM, rounded up cleanly or broken down into minutes and seconds across slow (150), average (200), fast (260), or speaking (130) presets.',
    formula:
      'Total Seconds = round((Word Count / Reading Speed WPM) × 60)',
    inputsGuide: [
      { field: 'Input Mode', explanation: 'Choose between pasting full draft text or typing a known word count.' },
      { field: 'Pace (WPM)', explanation: 'Select Silent Reading (150 / 200 / 260 WPM), Presentation Speaking (130 WPM), or a custom WPM.' },
    ],
    outputsGuide: [
      { output: 'Estimated Duration', explanation: 'Shows minutes & seconds alongside quick comparisons at slow, average, and fast speeds.' },
    ],
    examples: [
      {
        label: '1,000-Word Essay at 200 WPM',
        input: '1,000 words · 200 WPM',
        output: '5m 0s silent reading · ~7m 42s speaking (130 WPM)',
      },
      {
        label: '3-Minute Speech Planning',
        input: '390 words · 130 WPM',
        output: '3m 0s spoken presentation time',
      },
    ],
    features: [
      'Supports both raw pasted drafts and direct numeric word counts',
      'Presets for careful reading, typical reading, skimming, and keynote speaking',
      'Side-by-side comparison table across common WPM speeds',
    ],
    limitations: [
      'Does not factor in pause time for images, code blocks, equations, or Q&A interruptions.',
    ],
    faqs: [
      {
        question: 'What WPM rate is standard for website "min read" badges?',
        answer: 'Most publishing platforms use 200 words per minute for typical silent web reading.',
      },
      {
        question: 'Why is speaking WPM slower than reading WPM?',
        answer: 'People typically read silently around 200–250 WPM, whereas clear spoken delivery averages 120–140 WPM with natural breathing pauses.',
      },
      {
        question: 'Does this account for embedded tables or diagrams in my article?',
        answer: 'Only word counts are calculated; add 10–15 seconds per major chart if planning tight presentation timing.',
      },
      {
        question: 'Can I test a 5,000-word script without pasting the whole document?',
        answer: 'Yes. Switch to Enter Word Count Directly and type 5000 for instant timing estimates.',
      },
      {
        question: 'How does the calculator handle sub-minute durations?',
        answer: 'Short texts under 60 seconds display exact seconds (e.g., 45 sec) rather than rounding down to zero minutes.',
      },
    ],
  },
  'average-calculator': {
    introduction:
      'The Average Calculator computes arithmetic mean, median, mode, minimum, maximum, numeric range, and running sum from any list of numbers.',
    howItWorks:
      'The parser accepts numbers separated by commas, spaces, semicolons, or newlines. Mean sums all numbers and divides by count; Median sorts values ascending and averages the middle pair when count is even; Mode returns the most frequent value(s).',
    formula:
      'Mean = Σx / n | Median = middle value(s) of sorted x | Range = Max(x) − Min(x)',
    inputsGuide: [
      { field: 'Numbers Input', explanation: 'Enter integers, decimals, or negative numbers separated by spaces, commas, or line breaks.' },
    ],
    outputsGuide: [
      { output: 'Mean, Median & Mode', explanation: 'Displays central tendency metrics along with Count, Sum, Minimum, Maximum, and Range.' },
    ],
    examples: [
      {
        label: 'Test Scores Set',
        input: '85, 90, 90, 78, 92',
        output: 'Mean: 87 · Median: 90 · Mode: 90 · Sum: 435 · Range: 14',
      },
      {
        label: 'Even Count Median',
        input: '10 20 30 40',
        output: 'Mean: 25 · Median: 25 (average of 20 and 30) · Mode: None (all unique)',
      },
    ],
    features: [
      'Flexible delimiter parsing (commas, tabs, newlines, or spaces mixed)',
      'Computes Mean, Median, Mode (including multi-modal ties), Sum, Min, Max, and Range together',
      'Ignores stray commas or blank lines safely while reporting ignored non-numeric tokens',
    ],
    limitations: [
      'Extremely skewed datasets can shift the arithmetic mean heavily; inspect Median alongside Mean.',
      'Requires at least one valid finite number.',
    ],
    faqs: [
      {
        question: 'How should I separate numbers when pasting from Excel or CSV?',
        answer: 'Paste directly—commas, newlines, tabs, and spaces all work automatically without manual reformatting.',
      },
      {
        question: 'What appears for Mode when every number in my list occurs only once?',
        answer: 'The Mode tile clearly states No repeated values rather than misreporting an arbitrary item.',
      },
      {
        question: 'How is Median calculated when there is an even count of numbers?',
        answer: 'After sorting ascending, the two center values are averaged cleanly (for example, 20 and 30 yield 25).',
      },
      {
        question: 'Can I include negative numbers and decimals?',
        answer: 'Yes. Negative temperatures, financial variances, and floating-point measurements compute accurately.',
      },
      {
        question: 'What happens if my pasted list includes a blank line or stray word?',
        answer: 'Blank tokens are ignored and any non-numeric text tokens are flagged clearly so you know which tokens were skipped.',
      },
    ],
  },
  'ratio-calculator': {
    introduction:
      'The Ratio Calculator reduces any ratio A : B to lowest terms, converts it to a decimal factor, and solves missing values in proportional equations (A : B = C : D).',
    howItWorks:
      'Simplification scales inputs cleanly to integers and divides both by their Greatest Common Divisor (GCD). Proportion solving cross-multiplies A : B = C : D so D = (B × C) / A or C = (A × D) / B.',
    formula:
      'Simplified Ratio = (A / gcd(A,B)) : (B / gcd(A,B)) | Solve D = (B × C) / A | Solve C = (A × D) / B',
    inputsGuide: [
      { field: 'Ratio A & B', explanation: 'Enter the baseline pair (e.g., 1920 and 1080 or 3 and 2).' },
      { field: 'Known Value (C or D)', explanation: 'Select whether to solve for D (given C) or C (given D), and enter the known scaled dimension.' },
    ],
    outputsGuide: [
      { output: 'Simplified Ratio & Solved Proportion', explanation: 'Displays lowest whole-number ratio (e.g., 16 : 9), multiplier factor, and exact missing C or D.' },
    ],
    examples: [
      {
        label: 'Scale 1920×1080 Video',
        input: 'A = 1920, B = 1080, C = 1280',
        output: 'Simplified: 16 : 9 · Missing D = 720 (1280×720)',
      },
      {
        label: 'Recipe Scaling',
        input: 'Ratio 2 : 5, Target D = 15',
        output: 'Solved C = 6 (6 : 15)',
      },
    ],
    features: [
      'Built-in screen & photo presets (16:9, 4:3, 3:2, 1:1)',
      'Instant toggle to solve either side of the proportion (C or D)',
      'Handles decimal ratio inputs accurately via scaled GCD reduction',
    ],
    limitations: [
      'Both A and B must be non-zero for simplification and cross-multiplication.',
    ],
    faqs: [
      {
        question: 'What is the easiest way to resize a 16:9 video or thumbnail width?',
        answer: 'Click the 16:9 preset, enter your target width in C, and read the matching proportional height in D.',
      },
      {
        question: 'Can I simplify decimal ratios like 2.5 : 1?',
        answer: 'Yes. Values are scaled before finding the GCD so 2.5 : 1 reduces cleanly to 5 : 2.',
      },
      {
        question: 'Why does the calculator disallow 0 for A or B?',
        answer: 'Ratio scaling relies on dividing by A or B during cross-multiplication, which is undefined if either baseline term is zero.',
      },
      {
        question: 'How do I solve for C when I already know the height D?',
        answer: 'Switch the Solve For toggle to C and type your known D value.',
      },
      {
        question: 'Are proportions rounded to integers or exact decimals?',
        answer: 'Results display clean decimals (up to 4 places) unless the proportion yields an exact integer.',
      },
    ],
  },
  'fraction-percentage-converter': {
    introduction:
      'The Fraction & Percentage Converter simplifies fractions to lowest terms, converts between fractions, decimals, and percentages, and generates clean mixed numbers.',
    howItWorks:
      'Fraction mode divides numerator and denominator by their GCD and converts improper fractions into mixed form when |numerator| > denominator. Decimal and Percentage modes convert inputs into repeating-aware simplified fractions up to denominator 10,000.',
    formula:
      'Percent = (Numerator / Denominator) × 100 | Decimal = Numerator / Denominator | Mixed = floor(N / D) and (N mod D) / D',
    inputsGuide: [
      { field: 'Conversion Mode', explanation: 'Choose Fraction -> Decimal/Percent, Decimal -> Fraction/Percent, or Percent -> Fraction/Decimal.' },
      { field: 'Input Value(s)', explanation: 'Enter numerator & non-zero denominator, decimal number, or percentage.' },
    ],
    outputsGuide: [
      { output: 'Simplified Fraction, Mixed Form, Decimal & Percent', explanation: 'Shows all equivalent representations together.' },
    ],
    examples: [
      {
        label: 'Improper Fraction 7/4',
        input: 'Numerator = 7, Denominator = 4',
        output: 'Decimal: 1.75 · Percent: 175% · Mixed Number: 1 3/4',
      },
      {
        label: 'Decimal 0.375',
        input: '0.375',
        output: 'Simplified Fraction: 3/8 · Percentage: 37.5%',
      },
    ],
    features: [
      'Three-way bidirectional conversion: Fractions, Decimals, and Percentages',
      'Automatic GCD fraction simplification and mixed-number breakdown',
      'Inline non-zero denominator validation',
    ],
    limitations: [
      'Irrational numbers (or decimals with long non-terminating expansions) approximate to the closest clean rational fraction within bounded denominator.',
    ],
    faqs: [
      {
        question: 'What happens if I enter an improper fraction like 9/4?',
        answer: 'Alongside 2.25 and 225%, the tool automatically displays its mixed-number form (2 1/4).',
      },
      {
        question: 'How does Decimal -> Fraction avoid ugly denominators like 3333/10000 for 0.3333?',
        answer: 'The continued-fraction approximation looks for clean close denominators (like 1/3 for 0.333333) when decimals align closely.',
      },
      {
        question: 'Can I convert percentages greater than 100% or negative fractions?',
        answer: 'Yes. Negative fractions keep the minus sign cleanly normalized in front of the simplified ratio.',
      },
      {
        question: 'Why does denominator 0 trigger a warning?',
        answer: 'Division by zero has no defined rational value, so any denominator equal to 0 displays an alert.',
      },
      {
        question: 'How accurate are decimal conversions for fractions like 1/7?',
        answer: 'Decimals compute using full IEEE-754 floating point precision and display clean rounded readability.',
      },
    ],
  },
  'bmi-calculator': {
    introduction:
      'The BMI Calculator computes adult Body Mass Index (BMI) using metric (kg / cm) or US customary (lb / ft + in) measurements and highlights standard WHO weight classification ranges.',
    howItWorks:
      'US inputs convert pounds and feet/inches to kilograms and meters cleanly. BMI divides weight (kg) by height squared (m²), classifies the figure against standard adult categories (<18.5, 18.5–24.9, 25.0–29.9, 30+), and estimates the 18.5–24.9 reference weight band for your height.',
    formula:
      'BMI = Weight (kg) / [Height (m)]² | Reference Healthy Range = 18.5 × H² to 24.9 × H²',
    inputsGuide: [
      { field: 'Unit System', explanation: 'Switch between Metric (kg / cm) and Imperial (lb / ft + in).' },
      { field: 'Weight & Height', explanation: 'Enter positive body weight and standing height.' },
    ],
    outputsGuide: [
      { output: 'BMI Score, Category & Reference Band', explanation: 'Shows numeric BMI, WHO classification label, and healthy BMI weight bracket for your height.' },
    ],
    examples: [
      {
        label: 'Metric Example',
        input: '70 kg, 175 cm',
        output: 'BMI 22.9 · Normal weight (reference 56.7–76.3 kg)',
      },
      {
        label: 'Imperial Example',
        input: '165 lb, 5 ft 9 in',
        output: 'BMI 24.4 · Normal weight',
      },
    ],
    features: [
      'Instant Metric and Imperial unit support',
      'Standard adult category scale with clear range boundaries',
      'Reference weight bracket calculated dynamically for entered height',
    ],
    limitations: [
      'Standard adult BMI does not distinguish muscle mass from body fat or adjust for athletes, pregnancy, seniors, or children.',
      'For informational use only—not a medical diagnosis.',
    ],
    faqs: [
      {
        question: 'Is this BMI formula valid for children or teenagers?',
        answer: 'No. Children and teens require age- and sex-specific BMI percentile charts rather than fixed adult cutoffs.',
      },
      {
        question: 'Why might muscular athletes show a high BMI despite low body fat?',
        answer: 'BMI measures only total weight relative to height squared and cannot separate lean muscle mass from adipose tissue.',
      },
      {
        question: 'How is the Healthy Weight Range figure computed?',
        answer: 'It multiplies 18.5 and 24.9 by your height in meters squared to show the corresponding weight bounds in your chosen unit system.',
      },
      {
        question: 'Do Metric and Imperial modes use identical math?',
        answer: 'Yes. Imperial inputs convert using exact constants (1 lb = 0.45359237 kg, 1 in = 0.0254 m) into the same metric formula.',
      },
      {
        question: 'Is any entered height or weight data stored?',
        answer: 'No. Calculations stay solely inside your browser session memory.',
      },
    ],
  },
  'fuel-trip-cost-calculator': {
    introduction:
      'The Fuel & Trip Cost Calculator estimates total fuel needed, total fuel expense, cost per distance unit, and per-person split cost for road trips and daily commutes.',
    howItWorks:
      'In Metric mode (km, L/100km), Fuel = (Distance / 100) × Consumption; in Imperial mode (miles, MPG), Fuel = Distance / MPG. Multiplying by round-trip factor (1× or 2×) and fuel price gives total cost, which divides cleanly across travelers.',
    formula:
      'Metric Fuel = (Distance × TripFactor / 100) × L/100km | Imperial Fuel = (Distance × TripFactor) / MPG | Total Cost = Fuel × Price per Unit',
    inputsGuide: [
      { field: 'Distance & Round Trip', explanation: 'Enter one-way trip distance and toggle Round Trip if planning return travel.' },
      { field: 'Efficiency & Fuel Price', explanation: 'Enter vehicle consumption (L/100km or MPG), price per liter/gallon, currency, and passenger count.' },
    ],
    outputsGuide: [
      { output: 'Total Cost, Fuel Required & Split Share', explanation: 'Displays fuel volume, total cost, cost per passenger, and cost per 100 km or 100 miles.' },
    ],
    examples: [
      {
        label: '300 km One-Way Highway Drive',
        input: '300 km · 7.5 L/100km · $1.60/L · 3 passengers',
        output: '22.5 L fuel · $36.00 total · $12.00 per passenger',
      },
      {
        label: '250-Mile Round Trip (MPG)',
        input: '250 mi × 2 · 30 MPG · $3.60/gal',
        output: '16.67 gal · $60.00 total trip fuel',
      },
    ],
    features: [
      'Supports both L/100km (Metric) and MPG (Imperial) efficiency systems',
      'One-click Round Trip multiplier and Passenger Split calculator',
      'Multi-currency selector (USD, EUR, GBP, PKR, INR)',
    ],
    limitations: [
      'Actual fuel consumption varies with traffic congestion, elevation, tire pressure, air conditioning, and highway speeds.',
    ],
    faqs: [
      {
        question: 'What is the easiest way to budget a return trip automatically?',
        answer: 'Enter your one-way distance and check the Round Trip toggle—distance and fuel estimates double cleanly.',
      },
      {
        question: 'Does Passengers = 1 show total cost and per-person cost equally?',
        answer: 'Yes. Increasing passengers above 1 divides total fuel cost evenly to help carpooling splits.',
      },
      {
        question: 'Can I switch between L/100km and US MPG?',
        answer: 'Yes. Use the top unit toggle to switch between Kilometers + L/100km and Miles + MPG.',
      },
      {
        question: 'Are tolls, parking, or EV charging fees included?',
        answer: 'No. This utility estimates direct fuel volume and pump expense only.',
      },
      {
        question: 'How is cost per 100 km / 100 miles useful?',
        answer: 'It lets you compare commute costs across different vehicles or changing fuel prices on a fixed baseline.',
      },
    ],
  },
  'discount-calculator': {
    introduction:
      'The Discount Calculator computes exact savings, sale price after discount, optional sales tax, and final checkout total across multiple currencies.',
    howItWorks:
      'Discount Savings equals Original Price × (Discount % ÷ 100). Subtracting savings gives the discounted subtotal; if Sales Tax % is entered, tax calculates on that discounted subtotal before yielding the Final Price.',
    formula:
      'Discounted Price = Price × (1 − Discount% / 100) | Final Price = Discounted Price × (1 + Tax% / 100)',
    inputsGuide: [
      { field: 'Original Price & Currency', explanation: 'Enter the pre-discount tag price and choose currency symbol.' },
      { field: 'Discount (%) & Sales Tax (%)', explanation: 'Enter discount percentage (0–100%) and optional post-discount sales tax.' },
    ],
    outputsGuide: [
      { output: 'Final Price, Total Saved, Discounted Subtotal & Tax', explanation: 'Displays all four rounded figures cleanly plus a copyable summary.' },
    ],
    examples: [
      {
        label: '25% Off Sale Item',
        input: '$120.00 original · 25% discount · 0% tax',
        output: 'Save $30.00 · Final Price $90.00',
      },
      {
        label: 'Discount + 8% Sales Tax',
        input: '$200.00 · 20% off · 8% tax',
        output: 'Subtotal $160.00 · Tax $12.80 · Final $172.80',
      },
    ],
    features: [
      'Simultaneous display of You Save, After Discount, Tax Amount, and Final Checkout Price',
      'Guards negative prices and caps discounts over 100% with visible warnings',
      'Multi-currency formatting (USD, EUR, GBP, PKR, INR)',
    ],
    limitations: [
      'Sales tax calculates on the post-discount amount; certain coupons in specific jurisdictions tax the pre-coupon price.',
    ],
    faqs: [
      {
        question: 'Is sales tax applied before or after subtracting the discount?',
        answer: 'Sales tax applies to the reduced post-discount price, which matches standard retail store percentage discounts.',
      },
      {
        question: 'What happens if someone types a discount above 100%?',
        answer: 'Discounts above 100% are capped cleanly at 100% ($0.00 subtotal) with a visible notice so final totals never turn negative.',
      },
      {
        question: 'Can I calculate stacked discounts like 20% off plus an extra 10%?',
        answer: 'Run the first discount on the original price, then enter that discounted subtotal as your new Price with the extra 10% discount.',
      },
      {
        question: 'Does changing currency alter the math?',
        answer: 'No. Currency selection changes display symbols while keeping calculations identical.',
      },
      {
        question: 'How many decimal places are used in currency outputs?',
        answer: 'Money totals format consistently to 2 decimal places.',
      },
    ],
  },
  'tip-calculator': {
    introduction:
      'The Tip Calculator works out gratuity amount, total restaurant bill, and even split per person across quick tip presets or custom percentages.',
    howItWorks:
      'Tip Amount multiplies Pre-Tip Bill by (Tip % ÷ 100). Adding tip yields the Total Bill, and dividing Total Bill by People splits cost per guest with an optional toggle to round the per-person share up to whole currency units.',
    formula:
      'Tip = Bill × (Tip% / 100) | Total = Bill + Tip | Per Person = Total / People',
    inputsGuide: [
      { field: 'Bill Amount & Currency', explanation: 'Enter the check subtotal and select currency symbol.' },
      { field: 'Tip Percentage & People', explanation: 'Click a quick preset (10%, 15%, 18%, 20%, 25%) or set a custom %, and enter group size.' },
    ],
    outputsGuide: [
      { output: 'Tip, Total Bill & Split Share', explanation: 'Displays Tip Amount, Total Check, and Per-Person Total (plus rounded option).' },
    ],
    examples: [
      {
        label: 'Dinner Split Among 4',
        input: '$84.00 bill · 18% tip · 4 people',
        output: 'Tip: $15.12 · Total: $99.12 · Per Person: $24.78',
      },
      {
        label: 'Zero Tip Check',
        input: '$50.00 bill · 0% tip · 2 people',
        output: 'Tip: $0.00 · Per Person: $25.00',
      },
    ],
    features: [
      'One-tap tip buttons (10%, 15%, 18%, 20%, 25%) plus custom percentage input',
      'Group bill splitting down to exact cents or rounded whole amounts',
      'Copyable check breakdown for group messages',
    ],
    limitations: [
      'Rounding per-person shares up slightly increases the collected total relative to the exact unrounded bill.',
    ],
    faqs: [
      {
        question: 'Should I enter the pre-tax subtotal or post-tax total as the bill amount?',
        answer: 'That is your preference; most etiquette guides calculate tip on the pre-tax food and drink subtotal.',
      },
      {
        question: 'How does Round Up Per Person work?',
        answer: 'When enabled, each person’s share rounds up to the next whole dollar/unit so settling cash splits is simpler.',
      },
      {
        question: 'Can I enter a custom tip percentage like 12.5% or 22%?',
        answer: 'Yes. Type any percentage directly into the custom tip input box.',
      },
      {
        question: 'What happens if People is left blank or below 1?',
        answer: 'Group count safely defaults to at least 1 person so bill splitting never divides by zero.',
      },
      {
        question: 'Does the Copy button copy all numbers together?',
        answer: 'Yes. It copies Bill, Tip, Total, and Per-Person split as a clean one-line summary.',
      },
    ],
  },
  'loan-emi-calculator': {
    introduction:
      'The Loan EMI Calculator determines monthly loan payments (Equated Monthly Installments), total interest cost, total repayment, and a complete year-by-year amortization schedule.',
    howItWorks:
      'Annual interest rate divides by 12 × 100 to obtain monthly rate r, and term converts to n months. Standard EMI is P × r × (1+r)^n / ((1+r)^n − 1); when rate = 0%, EMI simplifies directly to P / n. Monthly interest and principal balances iterate across all years.',
    formula:
      'EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1], where r = Annual Rate / 1200 and n = Months',
    inputsGuide: [
      { field: 'Loan Principal & Currency', explanation: 'Enter total borrowed amount (after down payment) and display currency.' },
      { field: 'Annual Interest Rate (%) & Term', explanation: 'Enter nominal annual interest rate and loan duration in Years or Months (up to 600 months).' },
    ],
    outputsGuide: [
      { output: 'Monthly EMI & Interest Totals', explanation: 'Displays monthly payment, total interest paid, interest percentage share, and total repayment.' },
      { output: 'Yearly Amortization Schedule', explanation: 'Table showing Principal Paid, Interest Paid, and Ending Balance for every year of the loan.' },
    ],
    examples: [
      {
        label: '5-Year Personal / Auto Loan',
        input: '$25,000 · 6.5% APR · 5 years (60 months)',
        output: 'Monthly EMI: $489.15 · Total Interest: $4,349.22 · Total Paid: $29,349.22',
      },
      {
        label: '0% Promotional Financing',
        input: '$12,000 · 0% · 24 months',
        output: 'Monthly EMI: $500.00 · Total Interest: $0.00',
      },
    ],
    features: [
      'Switches cleanly between Years and Months input modes (up to 50 years / 600 months)',
      'Complete multi-year amortization schedule without hidden truncation',
      'Supports 0% interest promotional terms accurately',
    ],
    limitations: [
      'Uses fixed nominal monthly compounding; lender origination fees, insurance escrow, property taxes, or early payment penalties are excluded.',
      'For planning estimates only—verify official lender Truth-in-Lending disclosures.',
    ],
    faqs: [
      {
        question: 'Does the amortization table show all years for long 30-year or 40-year mortgages?',
        answer: 'Yes. Every year across the entire term up to 50 years (600 months) renders inside the scrollable schedule table.',
      },
      {
        question: 'Why is interest higher in Year 1 than in the final year?',
        answer: 'Each month’s interest charges against the remaining principal balance, so early payments mostly cover interest while later payments rapidly pay down principal.',
      },
      {
        question: 'How does a 0% APR financing term behave?',
        answer: 'At 0%, the calculator divides principal evenly by total months with zero interest charge.',
      },
      {
        question: 'Are loan origination fees or taxes added into EMI?',
        answer: 'No. Only loan principal and interest rate are modeled; add lender fees into Principal if financing them.',
      },
      {
        question: 'Can I copy the loan totals to compare multiple rates?',
        answer: 'Yes. Click Copy Loan Summary below the amortization table.',
      },
    ],
  },
  'compound-interest-calculator': {
    introduction:
      'The Compound Interest Calculator projects investment or savings growth over time with optional recurring monthly contributions across annual, quarterly, monthly, or daily compounding.',
    howItWorks:
      'The simulation advances month by month: effective monthly compound growth matches your selected compounding cadence (e.g., (1 + r/k)^(k/12) − 1), adding monthly deposits cleanly and summing Principal, Total Contributions, Total Interest Earned, and Ending Balance year by year.',
    formula:
      'Periodic Compounding Factor per Year = (1 + r/k)^k, iterated monthly alongside optional regular monthly deposits',
    inputsGuide: [
      { field: 'Initial Principal & Monthly Contribution', explanation: 'Set starting balance and optional monthly deposit amount.' },
      { field: 'Annual Rate (%), Years & Compounding Frequency', explanation: 'Select Annual, Quarterly, Monthly, or Daily (365/yr) compounding.' },
    ],
    outputsGuide: [
      { output: 'Future Balance & Growth Table', explanation: 'Shows Final Balance, Total Contributed, Total Interest Earned, and annual growth milestones.' },
    ],
    examples: [
      {
        label: '10-Year Savings with Monthly Deposit',
        input: '$5,000 start · $150/month · 7% annual · Monthly compounding · 10 years',
        output: 'Final Balance: $36,010.89 · Contributed: $23,000.00 · Interest: $13,010.89',
      },
      {
        label: 'Lump Sum Only (No Monthly Deposits)',
        input: '$10,000 · $0/mo · 5% · Annually · 5 years',
        output: 'Final Balance: $12,762.82 · Interest Earned: $2,762.82',
      },
    ],
    features: [
      'Combines initial lump sum with ongoing monthly contributions',
      'Annual, Quarterly, Monthly, and Daily (365) compounding frequencies',
      'Full year-by-year growth schedule showing contributions vs earned interest',
    ],
    limitations: [
      'Assumes constant nominal return rate; does not deduct inflation, capital gains taxes, or investment management fees.',
    ],
    faqs: [
      {
        question: 'How much difference does Daily vs Annual compounding make at 6% APR?',
        answer: 'At 6% nominal APR, annual compounding yields 6.00% APY while daily (365) compounding yields roughly 6.183% APY.',
      },
      {
        question: 'Can I run a lump-sum calculation without monthly additions?',
        answer: 'Yes. Set Monthly Contribution to 0 to project single-deposit compound growth.',
      },
      {
        question: 'Are monthly contributions assumed at the start or end of each month?',
        answer: 'Contributions accrue cleanly on a regular monthly cycle matching standard savings schedules.',
      },
      {
        question: 'Are taxes or inflation deducted from the Ending Balance?',
        answer: 'No. Results reflect pre-tax nominal currency growth.',
      },
      {
        question: 'What is the maximum number of projection years supported?',
        answer: 'You can project long-term compounding horizons up to 60 years.',
      },
    ],
  },
  'profit-margin-calculator': {
    introduction:
      'The Profit Margin Calculator evaluates Net Profit, Gross Profit Margin (%), Markup (%), and Revenue or Cost solve modes for pricing products and checking store profitability.',
    howItWorks:
      'Given Cost and Revenue: Profit = Revenue − Cost, Gross Margin % = (Profit / Revenue) × 100, and Markup % = (Profit / Cost) × 100. Switching to Target Margin mode solves the required Selling Price from Cost and desired Margin % using Cost / (1 − Margin% / 100).',
    formula:
      'Margin % = ((Revenue − Cost) / Revenue) × 100 | Markup % = ((Revenue − Cost) / Cost) × 100 | Price from Target Margin = Cost / (1 − Margin%/100)',
    inputsGuide: [
      { field: 'Calculation Mode', explanation: 'Choose Find Margin from Cost & Price OR Find Selling Price from Cost & Target Margin %.' },
      { field: 'Cost, Revenue / Target Margin % & Currency', explanation: 'Enter unit cost plus selling revenue (or desired margin below 100%).' },
    ],
    outputsGuide: [
      { output: 'Profit, Margin %, Markup % & Selling Price', explanation: 'Highlights gross margin vs markup differences clearly to avoid pricing mix-ups.' },
    ],
    examples: [
      {
        label: 'Unit Economics Check',
        input: 'Cost $40 · Selling Price $65',
        output: 'Profit: $25.00 · Gross Margin: 38.46% · Markup: 62.50%',
      },
      {
        label: 'Target 40% Margin Pricing',
        input: 'Cost $30 · Target Margin 40%',
        output: 'Recommended Price: $50.00 · Profit: $20.00 · Markup: 66.67%',
      },
    ],
    features: [
      'Two business pricing modes: Margin Analyzer and Target-Margin Pricer',
      'Side-by-side display of Gross Margin vs Markup percentages',
      'Alerts when Revenue is below Cost (loss) or Target Margin >= 100%',
    ],
    limitations: [
      'Models unit gross cost and price; shipping overhead, payment processing fees, or returns must be added into Cost manually.',
    ],
    faqs: [
      {
        question: 'What is the difference between Profit Margin and Markup?',
        answer: 'Margin measures profit as a percentage of Selling Price, while Markup measures profit as a percentage of Cost—so a $50 item costing $25 has a 50% Margin but a 100% Markup.',
      },
      {
        question: 'Why cannot Target Margin be 100% or higher when solving for Price?',
        answer: 'Unless Cost is zero, profit can never equal 100% of Selling Price because Cost takes a non-zero share of revenue.',
      },
      {
        question: 'Does the calculator flag when Cost exceeds Selling Price?',
        answer: 'Yes. Negative profit displays clearly as a net loss alongside negative margin and markup figures.',
      },
      {
        question: 'Should I include payment gateway fees inside Cost?',
        answer: 'Yes. Adding packaging, shipping, and processing fees into Cost gives an accurate true net margin.',
      },
      {
        question: 'Can I switch currency symbols without changing values?',
        answer: 'Yes. Select USD, EUR, GBP, PKR, or INR from the currency dropdown.',
      },
    ],
  },
};
