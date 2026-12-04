import type { ToolDetailContent } from '../toolDetails';

export const DATE_TIME_CONVERSION_DETAILS: Record<string, ToolDetailContent> = {
  'age-calculator': {
    introduction:
      'The Age Calculator computes exact chronological age in years, months, and days alongside total months, weeks, days lived, and countdown days remaining until your next birthday.',
    howItWorks:
      'Calendar dates are evaluated safely at UTC midnight to eliminate daylight-saving hour drift. Years, months, and days borrow exact prior-month day lengths (28–31 days with leap-year rules) rather than dividing by average 30-day months.',
    formula:
      'Exact Age = Calendar Borrow (Target Date − Birth Date) using actual Gregorian month lengths and leap years',
    inputsGuide: [
      { field: 'Date of Birth', explanation: 'Pick your birth year, month, and day using the date selector.' },
      { field: 'Target / Reference Date', explanation: 'Defaults to today; change to any future or historical date to calculate age as of that day.' },
    ],
    outputsGuide: [
      { output: 'Years, Months & Days', explanation: 'Exact calendar age plus total months, weeks, days lived, and next birthday countdown.' },
    ],
    examples: [
      {
        label: 'Milestone Check',
        input: 'DOB: 1998-06-15 · As of: 2026-12-03',
        output: '28 years, 5 months, 18 days · 10,398 days lived · Next birthday in 194 days',
      },
      {
        label: 'Leap-Day Birth Handling',
        input: 'DOB: 2000-02-29 · As of: 2026-03-01',
        output: '26 years, 0 months, 1 day',
      },
    ],
    features: [
      'True calendar-aware borrowing handling 28, 29, 30, and 31-day months accurately',
      'Optional custom Target Date to check past or future milestone ages',
      'Next birthday countdown and total days/weeks summary',
    ],
    limitations: [
      'Chronological age follows the standard Gregorian calendar rather than cultural lunar age systems.',
      'Target date must be on or after the birth date.',
    ],
    faqs: [
      {
        question: 'How does the Age Calculator treat leap-year February 29 birthdays?',
        answer: 'Calendar borrowing accounts for leap years accurately; in non-leap years, next birthday tracking rolls safely to the matching celebration date.',
      },
      {
        question: 'Can I find out how old someone will be on a future date like 2035?',
        answer: 'Yes. Update the Reference / Target Date input to any future year to preview exact future age.',
      },
      {
        question: 'Why do total months sometimes look slightly different from years × 12?',
        answer: 'Total Months displays completed full calendar months, including fractional years since your last birthday.',
      },
      {
        question: 'Does my local time zone affect which day is counted as Today?',
        answer: 'The default Reference Date reads your device calendar date and converts dates consistently without DST off-by-one shifts.',
      },
      {
        question: 'What happens if the Date of Birth is set later than the Target Date?',
        answer: 'A clear validation alert asks you to choose a Birth Date earlier than or equal to the Target Date.',
      },
    ],
  },
  'date-difference-calculator': {
    introduction:
      'The Date Difference Calculator measures exact calendar days, calendar weeks + days, year/month/day duration, and Monday–Friday weekdays between any two dates.',
    howItWorks:
      'Start and End dates normalize at UTC midnight and subtract cleanly regardless of order (tracking direction or swapping as needed). Weekday tally iterates daily Monday through Friday across the span, with an optional toggle to include the closing boundary day.',
    formula:
      'Calendar Days = |End UTC Midnight − Start UTC Midnight| / 86,400,000 (+1 if Include End Date is enabled)',
    inputsGuide: [
      { field: 'Start Date & End Date', explanation: 'Select two calendar dates in YYYY-MM-DD format.' },
      { field: 'Include End Date Toggle', explanation: 'Adds +1 day when both start and end dates count inclusively (e.g., hotel nights vs billable days).' },
    ],
    outputsGuide: [
      { output: 'Calendar Days, Weeks, Y/M/D & Weekdays', explanation: 'Shows total days, broken-down years/months/days, Monday–Friday workdays, and weekend days.' },
    ],
    examples: [
      {
        label: 'Full Year Span',
        input: '2026-01-01 to 2026-12-31 (Exclusive vs Inclusive)',
        output: '364 days exclusive · 365 days inclusive · 261 weekdays inclusive',
      },
      {
        label: 'Two-Week Sprint',
        input: '2026-10-05 to 2026-10-16 (Inclusive)',
        output: '12 calendar days · 10 Monday–Friday workdays · 2 weekend days',
      },
    ],
    features: [
      'Simultaneous Calendar Days, Weeks + Remaining Days, and Calendar Y/M/D breakdown',
      'Monday–Friday weekday counter and weekend day counter',
      'Include End Date toggle for inclusive sprint or leave planning',
    ],
    limitations: [
      'Weekday totals exclude Saturday and Sunday globally but do not subtract regional public holidays.',
    ],
    faqs: [
      {
        question: 'When should I check Include End Date?',
        answer: 'Check it when both boundary days count—such as counting paid leave days from Monday through Friday inclusive (5 days rather than 4 nights).',
      },
      {
        question: 'Why does the weekday counter not deduct national holidays?',
        answer: 'Holiday calendars vary by country, region, and employer, so the tool provides pure Monday–Friday counts cleanly.',
      },
      {
        question: 'What if the End Date is earlier than the Start Date?',
        answer: 'The calculator measures the absolute span between dates clearly without failing.',
      },
      {
        question: 'Does Daylight Saving Time cause a 23-hour day error?',
        answer: 'No. Dates calculate in pure UTC date boundaries so spring-forward and fall-back clocks never drop a day.',
      },
      {
        question: 'Can I compare dates decades apart?',
        answer: 'Yes. Any valid Gregorian calendar range across past or future centuries calculates accurately.',
      },
    ],
  },
  'time-calculator': {
    introduction:
      'The Time Calculator adds or subtracts Hours, Minutes, and Seconds durations and measures elapsed hours and minutes between two clock times, including overnight shifts.',
    howItWorks:
      'Duration mode converts both Hours/Minutes/Seconds inputs into total seconds, performs addition or subtraction, and formats normalized HH:MM:SS plus decimal hours. Clock Difference mode converts HH:MM timestamps into minutes and adds 24 hours automatically when Overnight Wrap applies.',
    formula:
      'Total Seconds = (H1×3600 + M1×60 + S1) ± (H2×3600 + M2×60 + S2) | Clock Span = (EndMin + Overnight×1440) − StartMin',
    inputsGuide: [
      { field: 'Mode Switch', explanation: 'Pick Add / Subtract Durations or Time Between Clock Times.' },
      { field: 'Hours / Minutes / Seconds or Start / End Clock', explanation: 'Enter non-negative time values or 24-hour clock timestamps.' },
    ],
    outputsGuide: [
      { output: 'HH:MM:SS, Decimal Hours & Total Minutes', explanation: 'Ideal for timesheets, payroll billing, audio editing, and shift tracking.' },
    ],
    examples: [
      {
        label: 'Sum Two Video Edits',
        input: '02:45:30 + 01:35:45',
        output: '04:21:15 · 4.35 decimal hours · 261.3 minutes',
      },
      {
        label: 'Night Shift Duration',
        input: 'Start 22:30 -> End 06:15 (Overnight)',
        output: '7 hours, 45 minutes · 7.75 decimal hours',
      },
    ],
    features: [
      'Automatic rollover of excess seconds (>=60) and minutes (>=60) into hours',
      'Clean negative-difference formatting when subtracting larger durations',
      'Decimal hours conversion (e.g., 7.75 hrs) ready for invoices and timesheets',
    ],
    limitations: [
      'Individual H/M/S inputs represent duration magnitudes (>= 0); negative numeric entries clamp to 0 with a visible status notice.',
    ],
    faqs: [
      {
        question: 'Can I enter 90 minutes directly without converting it to 1 hour 30 minutes first?',
        answer: 'Yes. Entering 90 into Minutes rolls automatically into normalized HH:MM:SS totals.',
      },
      {
        question: 'How do I measure an overnight work shift like 10:00 PM to 6:30 AM?',
        answer: 'Switch to Time Between Clock Times and enable Overnight Shift (or enter Start later than End) to add 24 hours automatically.',
      },
      {
        question: 'Why does the output include Decimal Hours like 4.25?',
        answer: 'Timesheets and freelance billing require decimal hours rather than clock minutes (e.g., 15 minutes = 0.25 hours).',
      },
      {
        question: 'What happens if subtracting Duration 2 exceeds Duration 1?',
        answer: 'The normalized difference displays a leading minus sign (e.g., -00:45:00) so remaining shortfall is clear.',
      },
      {
        question: 'Are negative duration digits accepted in H/M/S boxes?',
        answer: 'Negative digits clamp safely to 0 with an informational alert; select − Subtract between the two duration panels instead.',
      },
    ],
  },
  'add-days-to-date': {
    introduction:
      'The Add/Subtract Days Calculator shifts any starting date forward or backward by days, weeks, months, years, or Monday–Friday business days.',
    howItWorks:
      'Calendar offsets increment exact UTC date fields cleanly (handling month-end clamping safely). Business-day offsets step day by day forward or backward while counting only weekdays (Monday through Friday), optionally respecting selected count sign.',
    formula:
      'Result Date = Start Date ± (Calendar Days / Weeks / Months / Years) OR ± N Monday–Friday Steps',
    inputsGuide: [
      { field: 'Starting Date & Direction', explanation: 'Pick anchor date and choose Add (+) or Subtract (−).' },
      { field: 'Amount & Unit', explanation: 'Enter integer quantity and unit: Calendar Days, Weeks, Months, Years, or Business Days (Mon–Fri).' },
    ],
    outputsGuide: [
      { output: 'Target Date, Weekday Name & ISO Date', explanation: 'Shows formatted date, day of week, ISO string, and total elapsed calendar days.' },
    ],
    examples: [
      {
        label: '90-Day Contract Deadline',
        input: '2026-01-15 + 90 Calendar Days',
        output: 'Wednesday, April 15, 2026',
      },
      {
        label: '10 Business Days Delivery',
        input: 'Friday 2026-10-02 + 10 Business Days',
        output: 'Friday, October 16, 2026 (14 calendar days elapsed)',
      },
    ],
    features: [
      'Supports Calendar Days, Weeks, Months, Years, and Mon–Fri Business Days',
      'Instant Add / Subtract direction toggle with quick +7 / +30 / +90 presets',
      'Safe month-end clamping (e.g., Jan 31 + 1 month -> Feb 28/29)',
    ],
    limitations: [
      'Business Days skip Saturdays and Sundays only and do not skip country-specific public holidays.',
    ],
    faqs: [
      {
        question: 'What happens when adding 1 Month to January 31?',
        answer: 'Because February has only 28 or 29 days, JavaScript date overflow is avoided by clamping cleanly to the last valid day of February.',
      },
      {
        question: 'How does Business Days differ from Calendar Days?',
        answer: 'Business Days count only Mondays through Fridays, skipping every Saturday and Sunday across the target span.',
      },
      {
        question: 'Can I subtract weeks or years to look up a past date?',
        answer: 'Yes. Switch the action selector to Subtract (−) to count backward cleanly.',
      },
      {
        question: 'Does adding Months adjust correctly across leap years?',
        answer: 'Yes. Leap days on February 29 are handled cleanly by exact Gregorian calendar year logic.',
      },
      {
        question: 'Can I copy the resulting date in ISO YYYY-MM-DD format?',
        answer: 'Yes. Both readable weekday format and ISO date strings appear cleanly in the output panel.',
      },
    ],
  },
  'week-number-calculator': {
    introduction:
      'The Week Number Calculator identifies the official ISO-8601 week number (Weeks 1–53), ISO week-year, day of year (1–366), quarter, and exact Monday–Sunday week date range for any calendar date.',
    howItWorks:
      'Following ISO-8601, every week begins on Monday and ends on Sunday, and Week 1 is the week containing the year’s first Thursday (or equivalently January 4). Day-of-year counts elapsed days from January 1.',
    formula:
      'ISO Week = floor((OrdinalDayOfThursday − 1) / 7) + 1 | Quarter = ceil(Month / 3)',
    inputsGuide: [
      { field: 'Calendar Date', explanation: 'Pick any date (defaults to Today) or step weeks backward/forward.' },
    ],
    outputsGuide: [
      { output: 'ISO Week, Week Range, Day of Year & Quarter', explanation: 'Shows e.g. 2026-W49, Monday–Sunday range, Q1–Q4, and leap-year indicator.' },
    ],
    examples: [
      {
        label: 'January 1 Edge Case',
        input: '2027-01-01 (Friday)',
        output: '2026-W53 · Dec 28, 2026 – Jan 3, 2027 (belongs to ISO week-year 2026)',
      },
      {
        label: 'Mid-Year Date',
        input: '2026-07-15',
        output: '2026-W29 · Day 196 of 365 · Q3',
      },
    ],
    features: [
      'Full ISO-8601 week standard including 53-week years and cross-year boundaries',
      'Monday-to-Sunday exact week span display',
      'Day-of-year ordinal counter and fiscal quarter indicator',
    ],
    limitations: [
      'Follows international ISO-8601 (Monday start); organizations using US Sunday-start Week 1 rules around Jan 1 may differ by 1 week.',
    ],
    faqs: [
      {
        question: 'Why can January 1 sometimes show Week 52 or Week 53 of the previous year?',
        answer: 'Under ISO-8601, Week 1 always contains the first Thursday of the new year—so if Jan 1 falls on Friday, Saturday, or Sunday, those first days finish the prior year’s final ISO week.',
      },
      {
        question: 'Which day starts every ISO week?',
        answer: 'ISO-8601 weeks always begin on Monday and end on Sunday.',
      },
      {
        question: 'How many ISO weeks can a single calendar year have?',
        answer: 'Most years have 52 ISO weeks, while years starting on Thursday (or leap years starting Wednesday) have 53 weeks.',
      },
      {
        question: 'What is shown in the Day of Year metric?',
        answer: 'It shows how many days into the year your selected date sits (1 for Jan 1 through 365, or 366 in a leap year).',
      },
      {
        question: 'Does this calculate Q1–Q4 calendar quarters too?',
        answer: 'Yes. Jan–Mar = Q1, Apr–Jun = Q2, Jul–Sep = Q3, and Oct–Dec = Q4.',
      },
    ],
  },
  'countdown-timer': {
    introduction:
      'The Countdown Timer lets you time cooking, workouts, study blocks, presentations, and breaks down to the second with quick minute presets, a visual progress bar, +1 minute boost, and an optional completion chime.',
    howItWorks:
      'When you start the timer, it records a target timestamp (`Date.now() + remainingMs`) rather than decrementing fixed frame ticks, recalculating remaining milliseconds every 100 ms so the clock never drifts if a browser tab pauses briefly. On reaching zero, it optionally synthesizes a Web Audio finish chime.',
    formula:
      'Remaining ms = max(0, Target Timestamp − Current Timestamp) -> HH : MM : SS | Progress % = (Remaining ms / Total ms) × 100',
    inputsGuide: [
      { field: 'Hours, Minutes & Seconds', explanation: 'Enter custom hours (0–99), minutes (0–59), and seconds (0–59) before starting.' },
      { field: 'Quick Presets', explanation: 'One-click starter durations for 1 min, 3 min, 5 min, 10 min, 15 min, and 30 min.' },
      { field: 'Controls (+1 min / Pause / Reset / Sound)', explanation: 'Add 60 seconds anytime—even while running—pause/resume cleanly, reset, or mute the finish chime.' },
    ],
    outputsGuide: [
      { output: 'HH:MM:SS Display & Progress Bar', explanation: 'Shows tabular countdown numerals, proportional progress bar, and a Countdown Complete status banner at zero.' },
    ],
    examples: [
      {
        label: '5-Minute Quick Sprint',
        input: 'Preset: 5 min (00:05:00) · Click Start Timer',
        output: 'Counts smoothly down to 00:00:00, updates progress bar, and plays chime if Sound On',
      },
      {
        label: 'Extend Active Timer Mid-Session',
        input: 'Timer at 00:00:45 · Click +1 min',
        output: 'Extends remaining time immediately to 00:01:45 without stopping the countdown',
      },
    ],
    features: [
      'Drift-resistant timestamp delta timing (100 ms refresh loop)',
      'Six instant duration presets (1, 3, 5, 10, 15, and 30 minutes) plus custom HH/MM/SS inputs',
      'Live +1 min boost, Pause/Resume, Reset, and toggleable Web Audio finish chime',
    ],
    limitations: [
      'Audio chimes may require prior page interaction and device audio unmuted; closing the browser tab clears timer state.',
      'Duration inputs lock while actively running—click Pause or Reset to edit hours, minutes, or seconds directly.',
    ],
    faqs: [
      {
        question: 'Why does the countdown stay accurate even if I switch to another browser tab?',
        answer: 'Remaining time is calculated from system clock timestamps (`endTime - Date.now()`) rather than tick counters, preventing browser background-tab throttling from causing drift.',
      },
      {
        question: 'Can I add extra time while the countdown is already running?',
        answer: 'Yes. Clicking +1 min immediately adds 60 seconds to both the active remaining time and total bar without pausing the timer.',
      },
      {
        question: 'Why are the Hours, Minutes, and Seconds boxes disabled while running?',
        answer: 'Duration inputs lock during an active countdown to avoid accidental mid-run resets; click Pause or Reset to adjust them freely.',
      },
      {
        question: 'How does the finish sound work if my browser blocks autoplay audio?',
        answer: 'Clicking Start Timer counts as user interaction, allowing the lightweight built-in Web Audio chime to sound when Sound On is active.',
      },
      {
        question: 'When should I use Countdown Timer versus Pomodoro Timer?',
        answer: 'Use Countdown Timer for single custom intervals from seconds up to 99 hours, and use Pomodoro Timer when alternating Work, Short Break, and Long Break cycles.',
      },
    ],
  },
  'unit-converter': {
    introduction:
      'The Unit Converter handles multi-category measurements across Length, Weight/Mass, Temperature, Area, Volume, Speed, Data Storage, and Time from one workspace.',
    howItWorks:
      'Linear categories convert inputs into a common SI/base reference unit using exact defined conversion factors and divide by the target factor. Temperature converts via Celsius offsets ((°F − 32) × 5/9 and K − 273.15).',
    formula:
      'Linear Result = Input × FromFactor / ToFactor | Temperature: °C = (°F − 32) × 5/9 = K − 273.15',
    inputsGuide: [
      { field: 'Measurement Category', explanation: 'Select Length, Weight, Temperature, Area, Volume, Speed, Data Storage, or Time.' },
      { field: 'Value, From Unit & To Unit', explanation: 'Enter numeric value and swap From/To units instantly.' },
    ],
    outputsGuide: [
      { output: 'Converted Value & Quick Formula Note', explanation: 'Displays precise trimmed value alongside a one-click swap button and Copy control.' },
    ],
    examples: [
      {
        label: 'Kilometers to Miles',
        input: '10 km -> mi',
        output: '6.213712 mi',
      },
      {
        label: 'Fahrenheit to Celsius',
        input: '68 °F -> °C',
        output: '20 °C',
      },
    ],
    features: [
      'Eight measurement categories combined with instant bidirectional unit Swap',
      'Scientific precision formatting for very small values and clean rounding for whole numbers',
      'Absolute-zero physical boundary note inside Temperature mode',
    ],
    limitations: [
      'Volume uses US customary gallons/cups/fluid ounces; UK Imperial gallons differ slightly.',
      'Data Storage inside this general converter uses binary 1024-byte multiples; use the dedicated Data Storage Converter to compare Decimal (1000) vs Binary (1024).',
    ],
    faqs: [
      {
        question: 'Does Volume use US Gallons or UK Imperial Gallons?',
        answer: 'Volume conversions use standard US customary liquid units (1 US gallon = 3.785411784 L).',
      },
      {
        question: 'How do I reverse From and To units in one click?',
        answer: 'Click the Swap Units button between the two dropdowns to flip units immediately.',
      },
      {
        question: 'Can I enter negative values inside Temperature?',
        answer: 'Yes. Negative temperatures convert cleanly across °C, °F, and K, with a reminder if below physical absolute zero (−273.15 °C).',
      },
      {
        question: 'Why does Data Storage here show 1 KB = 1,024 Bytes?',
        answer: 'Operating systems commonly report binary powers of 1024; open the dedicated Data Storage Converter if you need SI base-1000 drive manufacturer comparisons.',
      },
      {
        question: 'When should I use specialized converters like Length or Weight instead?',
        answer: 'Dedicated converters display all units in a simultaneous comparison table rather than one single pair at a time.',
      },
    ],
  },
  'length-converter': {
    introduction:
      'The Length Converter converts distances and lengths instantaneously across Millimeters, Centimeters, Meters, Kilometers, Inches, Feet, Yards, Miles, and Nautical Miles.',
    howItWorks:
      'All metric and international imperial units anchor to exact meter constants (e.g., 1 inch = 0.0254 m exactly, 1 foot = 0.3048 m exactly, 1 international mile = 1,609.344 m, 1 nautical mile = 1,852 m).',
    formula:
      'Meters = Input × FromMetersFactor | Target = Meters / ToMetersFactor',
    inputsGuide: [
      { field: 'Distance Value & Source Unit', explanation: 'Enter any numeric length and select its starting unit.' },
      { field: 'Target Unit', explanation: 'Select primary output unit while viewing all 9 units in the comparison grid.' },
    ],
    outputsGuide: [
      { output: 'Primary Conversion + Full 9-Unit Comparison Table', explanation: 'Shows exact primary result plus simultaneous values across every metric and imperial unit.' },
    ],
    examples: [
      {
        label: 'Standard Screen Size',
        input: '27 Inches',
        output: '68.58 cm · 685.8 mm · 2.25 ft · 0.6858 m',
      },
      {
        label: 'Marathon Distance',
        input: '42.195 Kilometers',
        output: '26.218757 Miles · 42,195 m',
      },
    ],
    features: [
      'Exact international standard factors (0.3048 m/ft, 1852 m/nmi)',
      'Simultaneous full comparison grid across all 9 length scales',
      'Swap button and one-click value copy',
    ],
    limitations: [
      'US Survey Foot (used in legacy land surveying, differing by ~2 parts per million) is not modeled separately from the standard International Foot.',
    ],
    faqs: [
      {
        question: 'Does this use exact 0.0254 meters per inch?',
        answer: 'Yes. Exact international definitions (2.54 cm per inch, 0.3048 m per foot) keep metric/imperial conversions exact.',
      },
      {
        question: 'What is the difference between a Mile and a Nautical Mile?',
        answer: 'A statute mile equals 1,609.344 meters, whereas an international nautical mile (used in aviation and marine navigation) equals exactly 1,852 meters.',
      },
      {
        question: 'Why does the multi-unit grid display alongside the main output?',
        answer: 'Seeing centimeters, millimeters, inches, and feet together removes extra dropdown clicks when checking dimensions.',
      },
      {
        question: 'Are scientific notation values readable for tiny micron-scale numbers?',
        answer: 'Small positive results automatically expand clean significant digits for precision.',
      },
      {
        question: 'Can I convert negative elevation values like −50 meters?',
        answer: 'Yes. Negative inputs convert cleanly with matching signs.',
      },
    ],
  },
  'weight-converter': {
    introduction:
      'The Weight Converter translates mass values accurately across Milligrams, Grams, Kilograms, Metric Tons, Ounces, Pounds, and UK Stones.',
    howItWorks:
      'Inputs convert to exact kilograms using standard SI/avoirdupois constants (1 international pound = 0.45359237 kg exactly, 1 ounce = 1/16 lb, 1 stone = 14 lb, 1 metric ton = 1,000 kg) before scaling to every target unit.',
    formula:
      'Kilograms = Input × FromKgFactor | Target = Kilograms / ToKgFactor (1 lb = 0.45359237 kg; 1 stone = 6.35029318 kg)',
    inputsGuide: [
      { field: 'Weight Value & Units', explanation: 'Enter mass and choose starting/target units from mg, g, kg, t, oz, lb, or st.' },
    ],
    outputsGuide: [
      { output: 'Converted Mass + 7-Unit Breakdown Grid', explanation: 'Displays direct converted result plus simultaneous weights in all 7 scales.' },
    ],
    examples: [
      {
        label: 'Luggage Allowance',
        input: '23 kg -> lb',
        output: '50.70632 lb · 3.62188 st',
      },
      {
        label: 'Baking Ingredient',
        input: '16 Ounces -> Grams',
        output: '453.59237 g (1.0 lb)',
      },
    ],
    features: [
      'Covers SI metric (mg, g, kg, metric ton) and imperial (oz, lb, stone)',
      'Live multi-unit matrix showing every equivalent weight simultaneously',
      'Instant Swap button and Copy support',
    ],
    limitations: [
      'Uses standard avoirdupois ounces (28.3495 g) rather than troy ounces used in precious metals trading.',
      'Metric Ton equals 1,000 kg rather than US Short Ton (2,000 lb).',
    ],
    faqs: [
      {
        question: 'Does Metric Ton mean 1,000 kg or 2,000 pounds?',
        answer: 'Metric Ton (tonne) equals exactly 1,000 kilograms (~2,204.62 pounds), not the 2,000 lb US short ton.',
      },
      {
        question: 'Are ounces standard kitchen/parcel ounces or gold troy ounces?',
        answer: 'Standard avoirdupois ounces (1/16 pound = 28.3495231 g) are used rather than 31.1035 g troy ounces.',
      },
      {
        question: 'How many pounds equal 1 Stone?',
        answer: '1 UK/Imperial Stone equals exactly 14 avoirdupois pounds (6.35029318 kg).',
      },
      {
        question: 'Is there precision loss converting Grams to Pounds and back?',
        answer: 'Exact IEEE-754 double-precision arithmetic keeps round-trip error below negligible rounding limits.',
      },
      {
        question: 'Can I copy an individual row value from the comparison grid?',
        answer: 'Yes—use the primary Copy Result control or highlight any cell cleanly.',
      },
    ],
  },
  'temperature-converter': {
    introduction:
      'The Temperature Converter translates values instantly between Celsius (°C), Fahrenheit (°F), and Kelvin (K), showing boiling, freezing, and body-temperature benchmarks.',
    howItWorks:
      'Input converts first to Celsius (°C = (°F − 32) × 5/9, or °C = K − 273.15) and then computes exact Fahrenheit ((°C × 9/5) + 32) and Kelvin (°C + 273.15), flagging temperatures below physical absolute zero (−273.15 °C).',
    formula:
      '°F = (°C × 9/5) + 32 | °C = (°F − 32) × 5/9 | K = °C + 273.15',
    inputsGuide: [
      { field: 'Temperature Input & Scale', explanation: 'Enter any signed number and choose °C, °F, or K (or click quick physical presets).' },
    ],
    outputsGuide: [
      { output: 'All Three Temperature Scales', explanation: 'Displays equivalent °C, °F, and K cards simultaneously with formula explanation.' },
    ],
    examples: [
      {
        label: 'Normal Body Temperature',
        input: '37 °C',
        output: '98.6 °F · 310.15 K',
      },
      {
        label: 'Crossover Point',
        input: '-40 °C',
        output: '-40 °F · 233.15 K',
      },
    ],
    features: [
      'Simultaneous live display of Celsius, Fahrenheit, and Kelvin',
      'Quick benchmark buttons (Absolute Zero, Freezing, Room Temp, Body Temp, Boiling)',
      'Absolute zero physical validation warning',
    ],
    limitations: [
      'Kelvin converts using standard 273.15 offset without gas pressure or altitude adjustments for boiling/freezing points.',
    ],
    faqs: [
      {
        question: 'Why does −40 convert to −40 in both Celsius and Fahrenheit?',
        answer: 'Celsius and Fahrenheit linear scales intersect at exactly −40 degrees before diverging in opposite directions.',
      },
      {
        question: 'Why does typing −300 °C trigger an absolute-zero notice?',
        answer: '0 Kelvin (−273.15 °C / −459.67 °F) is the lowest thermodynamic temperature possible, so values below it are flagged for verification.',
      },
      {
        question: 'Why is there no degree symbol on Kelvin?',
        answer: 'By SI scientific convention, Kelvin is an absolute thermodynamic scale written as K rather than °K.',
      },
      {
        question: 'What boiling point does the quick Water Boiling preset use?',
        answer: 'Standard sea-level boiling at 1 atmosphere pressure (100 °C / 212 °F / 373.15 K).',
      },
      {
        question: 'Can I convert oven baking temperatures like 350 °F or 425 °F?',
        answer: 'Yes—350 °F converts cleanly to 176.67 °C and 425 °F to 218.33 °C.',
      },
    ],
  },
  'data-storage-converter': {
    introduction:
      'The Data Storage Converter converts digital capacity and file sizes across Bits, Bytes, KB/KiB, MB/MiB, GB/GiB, TB/TiB, and PB/PiB using both Decimal (base-1000) and Binary (base-1024) standards.',
    howItWorks:
      'Inputs convert first to exact Bytes (dividing Bits by 8, or multiplying by 1000^k in SI Decimal mode vs 1024^k in IEC Binary mode) so you can compare advertised drive capacities against operating-system reported values.',
    formula:
      'SI Decimal: 1 KB = 1,000 B (10^3) | IEC Binary: 1 KiB = 1,024 B (2^10) | 1 Byte = 8 Bits',
    inputsGuide: [
      { field: 'Size Value & Unit', explanation: 'Enter file size or disk capacity and choose unit from Bits up to Petabytes.' },
      { field: 'Standard Selector', explanation: 'Toggle Decimal SI (1000, storage drives & networking) vs Binary IEC (1024, OS RAM & files).' },
    ],
    outputsGuide: [
      { output: 'All Equivalent Storage Units', explanation: 'Shows converted Bits, Bytes, KB/MB/GB/TB/PB in one grid with exact base multiplier shown.' },
    ],
    examples: [
      {
        label: 'Advertised 1 TB SSD in Windows',
        input: '1,000,000,000,000 Bytes -> Binary GiB',
        output: '931.322575 GiB (explaining why 1 TB drives show ~931 GB in OS)',
      },
      {
        label: 'Bits to Megabytes',
        input: '100 Megabits (SI) -> Megabytes',
        output: '12.5 MB',
      },
    ],
    features: [
      'Explicit Decimal (base-1000) vs Binary (base-1024) mode switcher',
      'Includes Bits (b) alongside Byte-based units up to Petabytes',
      'Explains hardware capacity vs OS free-space discrepancy directly',
    ],
    limitations: [
      'Decimal SI vs Binary IEC only affect Kilo/Mega/Giga/Tera/Peta multipliers; Bytes remain 8 Bits in both modes.',
    ],
    faqs: [
      {
        question: 'Why does a 500 GB or 1 TB hard drive show less space inside Windows or macOS?',
        answer: 'Drive makers advertise in base-1000 Decimal GB/TB, whereas Windows reports capacity using base-1024 GiB/TiB—so 1,000 GB equals ~931.3 GiB.',
      },
      {
        question: 'How many Megabytes per second is a 100 Mbps internet connection?',
        answer: '100 Megabits per second (bits) divides by 8 bits per byte to equal 12.5 Megabytes per second theoretical maximum.',
      },
      {
        question: 'When should I choose Binary (1024) vs Decimal (1000)?',
        answer: 'Use Binary (KiB/MiB/GiB) for RAM, OS file sizes, and virtual machine memory; use Decimal (KB/MB/GB) for SSD labels and network speeds.',
      },
      {
        question: 'Does switching standard modes clear my typed input value?',
        answer: 'No. Your typed amount converts immediately under the new base standard.',
      },
      {
        question: 'Can it convert fractions of Bytes or Bits?',
        answer: 'Any positive decimal quantity calculates cleanly across all scales.',
      },
    ],
  },
  'color-converter': {
    introduction:
      'The Color Converter converts web and UI colors seamlessly between HEX, RGB, and HSL, previews live swatch fills, and reports WCAG contrast ratios against white and dark text.',
    howItWorks:
      'All channels synchronize around 0–255 sRGB integers: 3-digit or 6-digit HEX strings expand into RGB, which convert to cylindrical HSL degrees/percentages via standard chroma equations. Relative luminance calculates contrast ratio via (L1 + 0.05) / (L2 + 0.05).',
    formula:
      'Relative Luminance L = 0.2126R + 0.7152G + 0.0722B (linearized sRGB) | Contrast Ratio = (L_light + 0.05) / (L_dark + 0.05)',
    inputsGuide: [
      { field: 'Native Color Picker & HEX Input', explanation: 'Pick visually or type #RGB / #RRGGBB hex codes.' },
      { field: 'RGB & HSL Numeric Inputs', explanation: 'Fine-tune Red/Green/Blue (0–255) or Hue/Saturation/Lightness sliders and fields.' },
    ],
    outputsGuide: [
      { output: 'HEX, rgb(), hsl() Strings & WCAG Contrast', explanation: 'Displays ready-to-copy CSS values plus contrast ratios vs pure white (#FFFFFF) and dark ink (#10243E).' },
    ],
    examples: [
      {
        label: 'Brand Teal Swatch',
        input: '#16C6C9',
        output: 'rgb(22, 198, 201) · hsl(181, 80%, 44%) · 7.05:1 vs Dark Ink',
      },
      {
        label: '3-Digit Shorthand HEX',
        input: '#F60',
        output: '#FF6600 · rgb(255, 102, 0) · hsl(24, 100%, 50%)',
      },
    ],
    features: [
      'Synchronized HEX, RGB, HSL, and browser native color picker controls',
      'Instant WCAG 2.1 contrast score previews for light and dark text pairings',
      'Inline validation notice when an invalid HEX string is entered',
    ],
    limitations: [
      'Covers standard opaque sRGB / HEX6 colors; alpha transparency (#RRGGBBAA / rgba) and wide-gamut Display P3 are not modeled.',
    ],
    faqs: [
      {
        question: 'Does the HEX box accept 3-character shorthand codes like #1AF?',
        answer: 'Yes. Valid 3-digit shorthand codes expand cleanly into 6-digit RGB channels (e.g., #1AF -> #11AAFF).',
      },
      {
        question: 'What WCAG contrast ratio should body text aim for?',
        answer: 'WCAG AA accessibility requires at least 4.5:1 for normal text and 3.0:1 for large headings, while AAA targets 7.0:1.',
      },
      {
        question: 'What happens if I mistype a HEX character like #12ZZ99?',
        answer: 'An inline validation warning notes that the HEX code must be 3 or 6 hexadecimal digits (0–9, A–F) without scrambling the swatch.',
      },
      {
        question: 'Why is HSL useful when designing UI themes?',
        answer: 'HSL lets you keep Hue fixed while adjusting Lightness or Saturation numerically to build cohesive hover, active, and tint shades.',
      },
      {
        question: 'Can I copy ready-to-paste CSS strings directly?',
        answer: 'Yes. Dedicated copy buttons exist for #HEX, rgb(...), and hsl(...) syntax.',
      },
    ],
  },
  'number-base-converter': {
    introduction:
      'The Number Base Converter translates integers across Binary (Base 2), Octal (Base 8), Decimal (Base 10), and Hexadecimal (Base 16) simultaneously with validation per radix.',
    howItWorks:
      'Inputs validate against strict per-base digit alphabets ([0-1], [0-7], [0-9], [0-9A-F]) and parse safely using JavaScript BigInt(prefix + digits) so large 64-bit, 128-bit, or arbitrary integers convert without IEEE-754 floating-point precision loss.',
    formula:
      'Value = Σ digit_i × Base^i (using BigInt arbitrary-precision arithmetic across radices 2, 8, 10, and 16)',
    inputsGuide: [
      { field: 'Source Base Selector & Value', explanation: 'Pick Binary, Octal, Decimal, or Hexadecimal and type valid digits (with optional leading minus sign).' },
    ],
    outputsGuide: [
      { output: 'All Four Base Representations', explanation: 'Outputs Binary (spaced 4-bit nibble formatting option), Octal, Decimal, and uppercase Hexadecimal together.' },
    ],
    examples: [
      {
        label: 'Hex Color Channel to Binary',
        input: 'HEX FF',
        output: 'Decimal: 255 · Octal: 377 · Binary: 11111111',
      },
      {
        label: 'Large 64-Bit Integer Conversion',
        input: 'Decimal 18446744073709551615',
        output: 'HEX: FFFFFFFFFFFFFFFF (zero precision loss)',
      },
    ],
    features: [
      'Arbitrary-precision BigInt conversion—never loses digits past 53-bit JavaScript Number limits',
      'Strict per-radix validation immediately catching invalid digits like "8" in Octal or "G" in Hex',
      'Individual copy controls for Binary, Octal, Decimal, and Hex outputs',
    ],
    limitations: [
      'Converts integer values cleanly; fractional radix points (e.g., 10.101 in binary) are not converted.',
      'Negative values render with a leading minus sign rather than fixed-width two’s complement bit patterns.',
    ],
    faqs: [
      {
        question: 'Can this convert 64-bit memory addresses or huge integers accurately?',
        answer: 'Yes. Using native BigInt math ensures 64-bit and larger integers convert cleanly without rounding off low bits.',
      },
      {
        question: 'Can I paste values with 0x or 0b prefixes?',
        answer: 'Type raw digits cleanly (or strip prefixes) matching your selected base; invalid symbols trigger a clear input validation error.',
      },
      {
        question: 'Why does the Binary card group digits in nibbles of 4?',
        answer: 'Grouping bits in 4-bit nibbles (each matching one Hex digit) makes reading long binary strings much easier, while raw copying outputs clean digits.',
      },
      {
        question: 'Are hexadecimal letters case-sensitive?',
        answer: 'No. Both lowercase (ff) and uppercase (FF) inputs parse identically.',
      },
      {
        question: 'Does it support fractional numbers like 3.14?',
        answer: 'No. Number Base Converter handles whole integers only.',
      },
    ],
  },
};
