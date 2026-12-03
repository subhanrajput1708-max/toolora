export interface IllustrativeReview {
  id: string;
  name: string;
  title: string;
  rating: number;
  comment: string;
  toolSlug: string;
  toolName: string;
  createdAt: string;
  isIllustrative: true;
}

export const ILLUSTRATIVE_SAMPLE_REVIEWS: IllustrativeReview[] = [
  {
    id: 'sample-word-counter',
    name: 'Amina Tariq',
    title: 'Quick word and reading time checks before publishing',
    rating: 5,
    comment:
      'I paste newsletter drafts into the Word Counter before sending. Seeing both the character count without spaces and estimated reading time on one screen saves me an extra step.',
    toolSlug: 'word-counter',
    toolName: 'Word Counter',
    createdAt: '2026-09-14T10:15:00.000Z',
    isIllustrative: true,
  },
  {
    id: 'sample-loan-emi',
    name: 'David Kowalski',
    title: 'Clear monthly EMI and amortization table',
    rating: 5,
    comment:
      'Used the Loan EMI Calculator to compare a 3-year and 5-year auto payment plan. The year-by-year principal and interest breakdown makes the total cost easy to understand.',
    toolSlug: 'loan-emi-calculator',
    toolName: 'Loan EMI Calculator',
    createdAt: '2026-09-22T14:40:00.000Z',
    isIllustrative: true,
  },
  {
    id: 'sample-json-formatter',
    name: 'Priya Nair',
    title: 'Handy browser JSON formatter without uploading data',
    rating: 5,
    comment:
      'Needed to inspect an API response with nested objects and sort keys alphabetically. It formatted cleanly in two spaces right inside the browser with no sign-in required.',
    toolSlug: 'json-formatter-validator',
    toolName: 'JSON Formatter & Validator',
    createdAt: '2026-10-03T09:20:00.000Z',
    isIllustrative: true,
  },
  {
    id: 'sample-percentage',
    name: 'Hannah Lindholm',
    title: 'Three percentage calculators in one simple layout',
    rating: 4,
    comment:
      'Having what percent of, percentage share, and percentage change stacked together works well for checking weekly sales reports without opening a spreadsheet.',
    toolSlug: 'percentage-calculator',
    toolName: 'Percentage Calculator',
    createdAt: '2026-10-11T16:05:00.000Z',
    isIllustrative: true,
  },
  {
    id: 'sample-qr-code',
    name: 'Carlos Mendoza',
    title: 'Crisp SVG QR export for event flyers',
    rating: 5,
    comment:
      'Generated a link QR code for our workshop handout and downloaded the SVG version directly. It scaled cleanly in our print layout and scanned fast on two phones.',
    toolSlug: 'qr-code-generator',
    toolName: 'QR Code Generator',
    createdAt: '2026-10-19T11:50:00.000Z',
    isIllustrative: true,
  },
  {
    id: 'sample-date-diff',
    name: 'Farhan Siddiqui',
    title: 'Weekday counter helps with sprint scheduling',
    rating: 4,
    comment:
      'Checking both calendar days and Monday-to-Friday weekdays between project milestones took a few seconds. Clean date inputs with zero clutter on mobile.',
    toolSlug: 'date-difference-calculator',
    toolName: 'Date Difference Calculator',
    createdAt: '2026-10-27T08:30:00.000Z',
    isIllustrative: true,
  },
  {
    id: 'sample-password-gen',
    name: 'Rachel Bennett',
    title: 'Strong passwords with unambiguous character option',
    rating: 5,
    comment:
      'The option to exclude confusing characters like zero and uppercase O is useful when setting temporary team credentials locally in the browser.',
    toolSlug: 'password-generator',
    toolName: 'Password Generator',
    createdAt: '2026-11-04T19:10:00.000Z',
    isIllustrative: true,
  },
  {
    id: 'sample-unit-converter',
    name: 'Kenji Takahashi',
    title: 'Fast metric to imperial switching on mobile',
    rating: 5,
    comment:
      'Converted kilometers, pounds, and Celsius values while reviewing shipping specs on my phone. The swap button and instant output keep things straightforward.',
    toolSlug: 'unit-converter',
    toolName: 'Unit Converter',
    createdAt: '2026-11-12T13:25:00.000Z',
    isIllustrative: true,
  },
];
