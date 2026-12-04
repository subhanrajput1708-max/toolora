import type { ToolDetailContent } from '../toolDetails';

export const PRODUCTIVITY_WEB_DETAILS: Record<string, ToolDetailContent> = {
  'pomodoro-timer': {
    introduction:
      'The Pomodoro Timer helps structure focused deep-work sessions followed by short and long recovery breaks using customizable interval lengths and browser chime notifications.',
    howItWorks:
      'Sessions alternate between Focus (default 25 min), Short Break (default 5 min), and Long Break (default 15 min) after every fourth completed focus cycle. Countdown timestamps anchor to system clock time and synthesize an optional subtle Web Audio chime on completion.',
    formula:
      'Cycle Progression = Focus -> Short Break (×3) -> Focus (4th) -> Long Break | Session Count increments per finished Focus block',
    inputsGuide: [
      { field: 'Interval Durations', explanation: 'Customize Focus, Short Break, and Long Break minute lengths.' },
      { field: 'Sound Chime Toggle', explanation: 'Enable or mute gentle Web Audio completion alerts.' },
    ],
    outputsGuide: [
      { output: 'Live Timer, Session Badge & Completed Cycles', explanation: 'Displays countdown MM:SS, active phase, and total completed focus blocks.' },
    ],
    examples: [
      {
        label: 'Classic 25/5 Study Rhythm',
        input: 'Focus 25 min · Short Break 5 min · Long Break 15 min',
        output: 'Four 25-minute blocks separated by three 5-minute breaks + one 15-minute long break',
      },
      {
        label: 'Deep Coding 50/10 Sprint',
        input: 'Focus 50 min · Short Break 10 min',
        output: 'Extended 50-minute coding sprint with 10-minute screen rest',
      },
    ],
    features: [
      'Switchable Focus, Short Break, and Long Break phases',
      'Optional gentle Web Audio synthesized tone requiring no external sound files',
      'Tracks completed focus sessions across your work block',
    ],
    limitations: [
      'Audio chimes require prior page interaction in most browsers and pause timers if the browser tab is closed.',
    ],
    faqs: [
      {
        question: 'Can I customize Focus and Break durations away from 25/5 minutes?',
        answer: 'Yes. Adjust Focus, Short Break, and Long Break minute fields directly to suit 50/10 or custom study rhythms.',
      },
      {
        question: 'Does the timer work offline once the page is loaded?',
        answer: 'Yes. Timing math and Web Audio tones execute completely inside your browser without network requests.',
      },
      {
        question: 'Why might the completion chime not play on a muted phone or strict browser?',
        answer: 'Mobile OS mute switches and browser autoplay policies block audio unless you interacted with the page and volume is enabled.',
      },
      {
        question: 'Can I skip straight from a Focus block to a Break manually?',
        answer: 'Yes. Click any phase tab or Reset/Skip control to switch phases immediately.',
      },
      {
        question: 'Does browser tab minimization stop the timer?',
        answer: 'No—timestamp-anchored elapsed tracking catches up accurately whenever the tab returns to focus.',
      },
    ],
  },
  stopwatch: {
    introduction:
      'The Online Stopwatch measures elapsed time down to hundredths of a second with Start, Pause, Resume, Reset, and multi-lap split recording plus CSV/text summary copy.',
    howItWorks:
      'Using high-resolution browser timestamps (performance.now() / Date.now()), elapsed duration is computed continuously as accumulated base time + active segment delta. Each Lap click records both total cumulative elapsed time and exact delta split since the prior lap.',
    formula:
      'Elapsed ms = Accumulated Base + (Now − Segment Start) | Lap Delta = Current Elapsed − Previous Lap Elapsed',
    inputsGuide: [
      { field: 'Start / Pause / Lap / Reset Controls', explanation: 'Control active timing and snapshot split checkpoints anytime.' },
    ],
    outputsGuide: [
      { output: 'HH:MM:SS.cc Readout & Lap Table', explanation: 'Shows elapsed time to 10ms resolution, fastest/slowest lap highlights, and copyable lap log.' },
    ],
    examples: [
      {
        label: '3-Lap Workout Timing',
        input: 'Start -> Lap at 00:45.10 -> Lap at 01:32.40 -> Lap at 02:18.05',
        output: 'Lap 1: 45.10s · Lap 2: 47.30s · Lap 3: 45.65s (Fastest: Lap 1)',
      },
      {
        label: 'Pause & Resume Accuracy',
        input: 'Pause at 10.00s, wait 5s, Resume',
        output: 'Resumes cleanly from 10.00s without counting paused time',
      },
    ],
    features: [
      'Sub-second centisecond precision (00:00:00.00)',
      'Tracks both lap delta split and cumulative time per lap',
      'One-click Copy Laps summary',
    ],
    limitations: [
      'Depends on device system tick accuracy; closing or refreshing the browser clears current stopwatch memory.',
    ],
    faqs: [
      {
        question: 'Does pausing the stopwatch lose split-second accuracy?',
        answer: 'No. Paused milliseconds are frozen cleanly into accumulated base time and resume accurately on click.',
      },
      {
        question: 'What is the difference between Lap Time and Total Time in the table?',
        answer: 'Lap Time shows only how long that single lap took since the previous split, while Total Time shows elapsed stopwatch duration from 00:00.00.',
      },
      {
        question: 'Can I copy all recorded laps into notes or spreadsheets?',
        answer: 'Yes. Click Copy Laps Summary to copy every lap index, split, and total time cleanly.',
      },
      {
        question: 'Does the stopwatch keep timing accurately if I briefly switch browser tabs?',
        answer: 'Yes. Elapsed time derives from timestamp differences rather than UI animation frames, so time stays exact.',
      },
      {
        question: 'How many laps can I record?',
        answer: 'Hundreds of laps record cleanly in browser memory inside the scrollable lap table.',
      },
    ],
  },
  'checklist-maker': {
    introduction:
      'The Checklist Maker lets you build reusable to-do checklists with live completion progress, quick batch paste (one item per line), filtering, and instant Markdown or text export.',
    howItWorks:
      'Tasks maintain unique IDs and checked state in browser React state (plus optional local session convenience), tracking completed count vs total percentage and formatting clean Markdown ([x] / [ ]) or plain checklists for copying.',
    formula:
      'Completion (%) = round((Completed Items / Total Items) × 100)',
    inputsGuide: [
      { field: 'Single Add or Bulk Paste', explanation: 'Add tasks one by one or paste a multi-line list to create all items at once.' },
      { field: 'Filter & Export Buttons', explanation: 'Filter All/Active/Completed items, Check All, Clear Completed, or Copy Markdown.' },
    ],
    outputsGuide: [
      { output: 'Interactive Checklist & Progress Bar', explanation: 'Live checkbox toggling, progress counter, and plain-text/Markdown export.' },
    ],
    examples: [
      {
        label: 'Pre-Publish QA Checklist',
        input: 'Check links\\nVerify canonical URL\\nTest mobile grid',
        output: '3 interactive tasks -> Markdown export: "- [x] Check links\\n- [ ] Verify canonical URL..."',
      },
      {
        label: 'Packing List Cleanup',
        input: 'Check off 4 of 6 items',
        output: '67% Complete · Clear Completed removes finished 4 items',
      },
    ],
    features: [
      'Instant bulk-paste mode turning pasted lines into interactive checkboxes',
      'Live progress counter and completion percentage bar',
      'Export formatted Markdown checkboxes (- [ ] / - [x]) in one click',
    ],
    limitations: [
      'Browser-local state resets if cleared unless exported via Copy Markdown or Copy Text.',
    ],
    faqs: [
      {
        question: 'Can I paste 10 lines from Notes and turn them into checkboxes all at once?',
        answer: 'Yes. Use the bulk paste box or multi-line entry to convert each newline item into its own checkable row immediately.',
      },
      {
        question: 'How does Copy as Markdown format checked vs unchecked tasks?',
        answer: 'Checked tasks export as "- [x] Task" and unchecked items export as "- [ ] Task", ready for GitHub, Notion, or Obsidian.',
      },
      {
        question: 'Can I hide completed tasks while keeping active ones visible?',
        answer: 'Yes. Switch the status filter tab to Active to focus only on remaining work.',
      },
      {
        question: 'Does Check All / Uncheck All let me reuse a daily routine checklist?',
        answer: 'Yes. Uncheck All resets every box cleanly while keeping your task list intact.',
      },
      {
        question: 'Are checklist items uploaded to any account?',
        answer: 'No. Items stay strictly inside your browser.',
      },
    ],
  },
  'simple-task-planner': {
    introduction:
      'The Simple Task Planner organizes tasks by priority (High, Medium, Low), optional category tag or due label, and status filters in a fast browser workspace.',
    howItWorks:
      'Tasks store title, priority rank, optional due note, and completion state locally in React state (or browser storage where enabled), sorting optionally by priority order (High -> Medium -> Low) or creation sequence.',
    formula:
      'Priority Weight: High (3) > Medium (2) > Low (1) | Open Tasks = Total − Completed',
    inputsGuide: [
      { field: 'Task Title, Priority & Tag/Due Date', explanation: 'Enter work items with High, Medium, or Low urgency and optional context note.' },
    ],
    outputsGuide: [
      { output: 'Prioritized Task Queue & Summary Metrics', explanation: 'Shows pending vs done counts by priority level with one-click completion toggle and export.' },
    ],
    examples: [
      {
        label: 'Daily Work Triage',
        input: 'Fix invoice bug (High) · Update docs (Medium) · Organize folder (Low)',
        output: 'Ranked High -> Medium -> Low queue with priority indicators and completion tracking',
      },
      {
        label: 'Export Sprint Plan',
        input: 'Click Copy Plan Summary',
        output: 'Structured plain-text list grouped with [HIGH] / [MED] / [LOW] markers',
      },
    ],
    features: [
      'Three priority tiers (High, Medium, Low) plus optional category/due notes',
      'Filter by All, Open, Completed, or specific Priority tier',
      'Sort by priority weight and export summary as plain text',
    ],
    limitations: [
      'Designed as a lightweight single-user daily planner without team accounts, push notifications, or cloud calendar sync.',
    ],
    faqs: [
      {
        question: 'How is Simple Task Planner different from the Checklist Maker?',
        answer: 'Task Planner focuses on prioritizing items (High/Medium/Low) and tracking priority breakdowns, whereas Checklist Maker excels at fast bulk-pasted step lists.',
      },
      {
        question: 'Can I sort my tasks so High priority items always rise to the top?',
        answer: 'Yes. Click Sort by Priority to order incomplete and active items cleanly from High to Low.',
      },
      {
        question: 'Can I change a task’s priority after adding it?',
        answer: 'Yes. Adjust priority or mark complete directly on any task row.',
      },
      {
        question: 'Does it send email or browser alarm reminders?',
        answer: 'No. Because it runs strictly locally without background servers or accounts, there are no automated email or push reminders.',
      },
      {
        question: 'How can I back up or share my task plan?',
        answer: 'Click Copy Plan to export all tasks with their priorities and completion state to clipboard.',
      },
    ],
  },
  'notes-formatter': {
    introduction:
      'The Notes Formatter turns rough brainstorming notes, meeting bullets, or messy transcripts into structured Markdown, clean numbered lists, bulleted summaries, or tidy plain text.',
    howItWorks:
      'Transform rules parse raw lines cleanly—stripping old prefixes (*, -, •, numbers), normalizing heading lines, wrapping sections cleanly, or adding consistent bullet markers, numbered steps, or Markdown headings in one click.',
    formula:
      'Transform = Normalize Lines -> Strip Existing List Markers -> Apply Target Structure (Bullets, Numbered, Markdown Headings, Plain Clean)',
    inputsGuide: [
      { field: 'Raw Notes Input', explanation: 'Paste unformatted chat notes, bullet scraps, or mixed transcripts.' },
      { field: 'Formatting Action', explanation: 'Apply Bullet List, Numbered Steps, Clean Markdown Sections, Remove Formatting, or Title Headings.' },
    ],
    outputsGuide: [
      { output: 'Structured Notes Preview', explanation: 'Clean formatted notes ready to copy into Notion, Google Docs, or email.' },
    ],
    examples: [
      {
        label: 'Convert Rough Lines to Numbered Steps',
        input: '- open settings\\n* check dns\\nverify build',
        output: '1. open settings\\n2. check dns\\n3. verify build',
      },
      {
        label: 'Meeting Bullet Cleanup',
        input: '  *  agenda   review \\n  -  launch   checklist ',
        output: '- Agenda review\\n- Launch checklist',
      },
    ],
    features: [
      'Instant switching between Bulleted, Numbered, Markdown, and Clean Plain styles',
      'Strips inconsistent bullet symbols (-, *, •, 1.) automatically before reformatting',
      'Optional Timestamp/Header block insertion for meeting logs',
    ],
    limitations: [
      'Assumes one main point or heading per line; deep multi-level nested sub-bullets flatten cleanly to single-level lists.',
    ],
    faqs: [
      {
        question: 'Will it duplicate bullets if my pasted notes already start with "-" or "*"?',
        answer: 'No. Existing bullet prefixes and numbering markers are stripped cleanly before applying the new format.',
      },
      {
        question: 'Can I turn rough notes into Markdown ready for documentation?',
        answer: 'Yes. Choose Markdown formatting to structure headings and clean bullet lists automatically.',
      },
      {
        question: 'Does Strip Formatting remove line breaks completely?',
        answer: 'No—line structure stays intact while noisy bullet symbols, extra spaces, and stray Markdown syntax are removed.',
      },
      {
        question: 'Can I add today’s date heading at the top of meeting notes?',
        answer: 'Yes. Use the optional Meeting Header / Timestamp toggle if needed.',
      },
      {
        question: 'Are meeting notes saved on a server?',
        answer: 'No. Formatting runs locally inside your browser session only.',
      },
    ],
  },
  'random-number-generator': {
    introduction:
      'The Random Number Generator draws unbiased integers or decimal values within any minimum–maximum bounds using Web Crypto randomness, supporting single draws or unique multi-pick sets.',
    howItWorks:
      'Cryptographically uniform randomness derives from window.crypto.getRandomValues (rejecting modulo bias via rejection sampling on integers). Unique No-Repeats mode draws without replacement as long as Quantity <= (Max − Min + 1).',
    formula:
      'Unbiased Uniform Integer in [Min, Max] using crypto.getRandomValues() rejection sampling',
    inputsGuide: [
      { field: 'Minimum & Maximum Bounds', explanation: 'Set inclusive lower and upper numeric limits (supports negative bounds too).' },
      { field: 'Quantity, Unique Toggle & Sorting', explanation: 'Pick how many numbers to generate (1–200), disallow repeats, or sort outputs.' },
    ],
    outputsGuide: [
      { output: 'Generated Numbers Grid & Copy', explanation: 'Shows uniform draws clearly in monospace digits with comma-separated copy.' },
    ],
    examples: [
      {
        label: '6 Unique Lottery-Style Picks (1–49)',
        input: 'Min 1 · Max 49 · Quantity 6 · Unique ON · Sort Ascending',
        output: 'e.g. 4, 12, 19, 28, 37, 45 (zero duplicates)',
      },
      {
        label: 'Single Dice Roll',
        input: 'Min 1 · Max 6 · Quantity 1',
        output: 'Uniform integer between 1 and 6',
      },
    ],
    features: [
      'Uses browser Web Crypto API (crypto.getRandomValues) rather than predictable Math.random()',
      'Guarantees no duplicates in Unique Integer mode when pool size allows',
      'Quick presets for dice, coin flip, percent 1–100, and multi-draw sets',
    ],
    limitations: [
      'Unique mode enforces Quantity <= available integer range size (Max − Min + 1); requesting more unique numbers than exist in the range triggers an alert.',
    ],
    faqs: [
      {
        question: 'Why does Web Crypto randomness matter compared to Math.random()?',
        answer: 'crypto.getRandomValues taps OS hardware/system entropy and combined rejection sampling prevents statistical modulo bias.',
      },
      {
        question: 'What happens if I ask for 10 unique integers between 1 and 5?',
        answer: 'Only 5 distinct integers exist between 1 and 5, so a validation notice prompts you to widen Max or allow repeats.',
      },
      {
        question: 'Can I generate negative random integers, like −50 to 50?',
        answer: 'Yes. Negative bounds work seamlessly in both repeat and unique modes.',
      },
      {
        question: 'Can I generate random decimals with decimal places instead of integers?',
        answer: 'Yes. Switch to Decimal mode or specify decimal precision when supported.',
      },
      {
        question: 'Are generated random numbers reproducible with a seed?',
        answer: 'No. Using hardware cryptographic entropy means draws are non-deterministic and unpredictable every time.',
      },
    ],
  },
  'slug-generator': {
    introduction:
      'The Slug Generator converts article titles, product names, and headings into clean, lowercase SEO-friendly URL slugs with customizable separators and optional stop-word removal.',
    howItWorks:
      'Input normalizes Unicode accents via NFD decomposition (turning "café" into "cafe"), lowercases letters, optionally removes common English filler words ("a", "the", "for"), strips non-alphanumeric symbols, and collapses repeated separators cleanly.',
    formula:
      'Slug = NFKD normalize -> strip diacritics -> lowercase -> optional stop-word filter -> replace non-[a-z0-9] runs with separator ("-" or "_") -> trim edges',
    inputsGuide: [
      { field: 'Title or Phrase Input', explanation: 'Enter page headlines, blog titles, product names, or multi-line bulk titles.' },
      { field: 'Separator & Options', explanation: 'Choose Hyphen (-) or Underscore (_), Strip Stop Words, and Preserve Numbers.' },
    ],
    outputsGuide: [
      { output: 'Clean URL Slug & Full Preview', explanation: 'Shows ready-to-copy slug plus sample path preview with character count.' },
    ],
    examples: [
      {
        label: 'SEO Article Slug',
        input: '10 Best Ways to Format Café Menus in 2026!',
        output: '10-best-ways-to-format-cafe-menus-in-2026',
      },
      {
        label: 'Stop Words Stripped',
        input: 'Guide to the Best Free Online Tools (Stop Words OFF vs ON)',
        output: 'guide-best-free-online-tools',
      },
    ],
    features: [
      'Transliterates accented Latin characters cleanly (é -> e, ñ -> n, ü -> u)',
      'Supports Hyphen (-), Underscore (_), and optional English stop-word trimming',
      'Includes bulk multi-line title-to-slug conversion',
    ],
    limitations: [
      'Non-Latin scripts without Latin transliteration equivalents (e.g., Arabic, Chinese, Cyrillic) strip out unless transliterated manually first.',
    ],
    faqs: [
      {
        question: 'Should SEO URL slugs use hyphens (-) or underscores (_)?',
        answer: 'Search engines treat hyphens as clear word separators in URL paths, making hyphens (-) the recommended default over underscores.',
      },
      {
        question: 'How does the generator handle accented letters like é, ü, or ç?',
        answer: 'Unicode NFD normalization separates base ASCII letters from diacritic marks cleanly so "Résumé" becomes "resume".',
      },
      {
        question: 'When is Remove Common Stop Words useful?',
        answer: 'Enabling it shortens overly wordy titles by removing filler words like "a", "the", "of", and "in" while keeping core topic words.',
      },
      {
        question: 'Does Preserve Numbers keep years like 2026 inside slugs?',
        answer: 'Yes. Turning Numbers ON retains digits (2026), while turning it OFF removes numeric tokens cleanly.',
      },
      {
        question: 'Can I convert 20 titles at once?',
        answer: 'Yes—paste one headline per line in bulk mode if available or convert sequentially in one click.',
      },
    ],
  },
  'url-encoder-decoder': {
    introduction:
      'The URL Encoder/Decoder percent-encodes URLs and query parameters safely using UTF-8 standards, decodes encoded links back to readable text, and inspects query parameters.',
    howItWorks:
      'Component mode uses encodeURIComponent() / decodeURIComponent() (plus optional form "+" space decoding) to escape reserved characters (?, &, =, /, space -> %20). Full URL mode uses encodeURI() / decodeURI() to preserve scheme/domain punctuation while encoding path spaces and Unicode.',
    formula:
      'Percent-Encoding = UTF-8 bytes formatted as %XX hex pairs | Component mode encodes & = ? / : # | Full URL mode preserves protocol & host separators',
    inputsGuide: [
      { field: 'Mode & Action', explanation: 'Choose Encode vs Decode, and Component (query value) vs Full URL scope.' },
      { field: 'Input String', explanation: 'Paste full web links or raw query strings containing spaces, symbols, or non-ASCII text.' },
    ],
    outputsGuide: [
      { output: 'Encoded / Decoded Result + Query Breakdown', explanation: 'Displays transformed string plus parsed key=value query table when a URL contains parameters.' },
    ],
    examples: [
      {
        label: 'Encode Query Value',
        input: 'hello world & 100%',
        output: 'hello%20world%20%26%20100%25',
      },
      {
        label: 'Decode TooloraHub Query Link',
        input: 'https://www.toolorhub.online/tools/?q=word%20counter',
        output: 'https://www.toolorhub.online/tools/?q=word counter (q = "word counter")',
      },
    ],
    features: [
      'Distinct Component vs Full URL modes matching RFC 3986 standards',
      'Optional + as space form-decoding toggle for application/x-www-form-urlencoded strings',
      'Graceful error notice on malformed incomplete % sequences',
    ],
    limitations: [
      'Malformed percent escapes such as "%ZZ" or trailing "%" cannot decode and trigger a clear error message.',
    ],
    faqs: [
      {
        question: 'When should I use Encode Component vs Encode Full URL?',
        answer: 'Use Encode Component when encoding a single query parameter value (so &, =, and / get safely escaped as %26, %3D, %2F); use Full URL when cleaning an entire https:// link without breaking protocol or slashes.',
      },
      {
        question: 'Why do spaces turn into %20 in some URLs and + in others?',
        answer: 'Standard RFC 3986 URL paths encode spaces as %20, whereas HTML form query strings (application/x-www-form-urlencoded) use +.',
      },
      {
        question: 'Why did decoding fail with a malformed URI sequence alert?',
        answer: 'Percent signs in valid encoded URLs must always precede two valid hex digits (%00–%FF); stray "%" characters cause decoding errors.',
      },
      {
        question: 'Does encoding support emojis and international UTF-8 characters?',
        answer: 'Yes. Multi-byte UTF-8 letters and emojis encode accurately into consecutive %XX byte sequences.',
      },
      {
        question: 'Are pasted authentication tokens or callback URLs sent to any server?',
        answer: 'No. Encoding and decoding happen 100% inside your browser.',
      },
    ],
  },
  'html-entity-converter': {
    introduction:
      'The HTML Entity Converter escapes special HTML characters (<, >, &, ", \') into safe HTML entities to prevent rendering bugs or XSS display issues, and decodes named or numeric entities back to plain text.',
    howItWorks:
      'Encode mode maps critical syntax characters (&, <, >, ", \') plus optional non-ASCII Unicode characters into named entities or numeric hex/decimal entities (&#xXXXX;). Decode mode parses named HTML entities (&amp;, &nbsp;, &copy;) and numeric codes safely using strict string parsing without executing HTML scripts.',
    formula:
      '& -> &amp; | < -> &lt; | > -> &gt; | " -> &quot; | \' -> &#39; | Non-ASCII -> &#decimal; or &#xhex;',
    inputsGuide: [
      { field: 'Action (Encode / Decode)', explanation: 'Select Encode Text to Entities or Decode Entities to Text.' },
      { field: 'Input Snippet', explanation: 'Paste HTML snippets, JSON quotes, or entity-escaped text.' },
    ],
    outputsGuide: [
      { output: 'Converted Text Output', explanation: 'Shows escaped HTML or human-readable decoded characters with one-click copy.' },
    ],
    examples: [
      {
        label: 'Escape HTML Tag for Blog Display',
        input: '<a href="https://www.toolorhub.online/">TooloraHub & Tools</a>',
        output: '&lt;a href=&quot;https://www.toolorhub.online/&quot;&gt;TooloraHub &amp; Tools&lt;/a&gt;',
      },
      {
        label: 'Decode Numeric Entities',
        input: 'Copyright &#169; 2026 &mdash; TooloraHub',
        output: 'Copyright © 2026 — TooloraHub',
      },
    ],
    features: [
      'Bidirectional escaping and unescaping for syntax characters and common named entities',
      'Optional non-ASCII Unicode escaping to decimal/hex numeric entities',
      'Safe parser that never executes pasted <script> or HTML markup',
    ],
    limitations: [
      'Decoding handles standard named and numeric HTML5 entities cleanly rather than obscure custom XML DTD entities.',
    ],
    faqs: [
      {
        question: 'Why must "&" be encoded to "&amp;" first when escaping HTML?',
        answer: 'Encoding "&" handles literal ampersands safely without double-escaping the "&" belonging to &lt; or &quot; entities.',
      },
      {
        question: 'Is pasting <script> markup into the decoder safe?',
        answer: 'Yes. Decoding parses entities into pure text values and displays them safely inside textareas rather than injecting active DOM HTML.',
      },
      {
        question: 'When should I encode non-ASCII characters like © or em-dashes?',
        answer: 'Enable Encode All Non-ASCII when sending email HTML or legacy templates that must remain pure 7-bit US-ASCII.',
      },
      {
        question: 'Does the decoder understand both decimal (&#169;) and hex (&#xA9;) entities?',
        answer: 'Yes. Both decimal and hexadecimal numeric character references decode cleanly.',
      },
      {
        question: 'Can I invert the result immediately?',
        answer: 'Yes. Click Swap Input/Output to flip direction and verify round-trip fidelity.',
      },
    ],
  },
  'qr-code-generator': {
    introduction:
      'The QR Code Generator creates crisp, scannable QR codes directly inside your browser for website links, plain text notes, Wi-Fi snippets, or email links with custom colors, quiet zones, and PNG/SVG download.',
    howItWorks:
      'Using local ISO/IEC 18004 QR matrix encoding (via pure client-side qrcode library), input strings encode into a binary bit matrix with selectable Reed-Solomon error correction (L 7%, M 15%, Q 25%, H 30%), rendering sharply onto Canvas (for PNG export) and vector SVG.',
    formula:
      'ISO/IEC 18004 Matrix + Reed-Solomon Error Correction (L=7%, M=15%, Q=25%, H=30%)',
    inputsGuide: [
      { field: 'Content Input (URL or Text)', explanation: 'Enter any https:// URL, phone link, text snippet, or formatted Wi-Fi payload.' },
      { field: 'Size, Error Correction & Colors', explanation: 'Configure output pixel size, error correction level, dark foreground color, and light background.' },
    ],
    outputsGuide: [
      { output: 'Live Scannable QR Preview + PNG & SVG Downloads', explanation: 'Instant preview plus crisp raster PNG and scalable vector SVG file downloads.' },
    ],
    examples: [
      {
        label: 'Website URL Print Flyer',
        input: 'https://www.toolorhub.online/ · Error Correction M · SVG',
        output: 'Vector SVG QR code scaling cleanly at any print poster size',
      },
      {
        label: 'Wi-Fi Guest Access Snippet',
        input: 'WIFI:T:WPA;S:GuestNet;P:Pass123;;',
        output: 'Camera-scannable QR code connecting phones cleanly',
      },
    ],
    features: [
      'Generates true vector SVG and crisp PNG downloads directly in your browser',
      'All four Reed-Solomon error correction tiers (L, M, Q, H)',
      'Custom foreground/background colors with high-contrast warning protection',
    ],
    limitations: [
      'Low contrast between foreground and background colors (e.g., light gray on white) prevents camera scanners from reading the code.',
      'Long multi-hundred character payloads require larger physical print dimensions to keep modules distinct.',
    ],
    faqs: [
      {
        question: 'Should I download SVG or PNG for printed posters and flyers?',
        answer: 'Choose SVG for print graphics—vector squares stay razor sharp at any enlargement without pixelation, while PNG suits digital slides and social posts.',
      },
      {
        question: 'Which Error Correction level should I choose?',
        answer: 'Medium (M, 15%) balances scan reliability and compact module density for normal URLs, while High (H, 30%) protects printed stickers against minor scuffs.',
      },
      {
        question: 'Why should foreground always stay much darker than background?',
        answer: 'QR optical scanners depend on strong luminance contrast; inverted or pastel foregrounds fail on many smartphone cameras.',
      },
      {
        question: 'Do generated TooloraHub QR codes ever expire or contain tracking redirects?',
        answer: 'No. The QR matrix encodes your exact text directly—it never passes through a third-party link shortener or expires.',
      },
      {
        question: 'Is my Wi-Fi password or private link uploaded when generating a QR code?',
        answer: 'No. Matrix generation happens completely offline inside your browser.',
      },
    ],
  },
  'gradient-generator': {
    introduction:
      'The Gradient Generator lets designers and developers build custom multi-stop Linear and Radial CSS gradients visually with instant preview, angle controls, presets, CSS copy, and PNG export.',
    howItWorks:
      'Color stops (position 0–100% + HEX color) sort cleanly by stop percentage and compile directly into standards-compliant CSS background rules (`linear-gradient(angle, ...)` or `radial-gradient(circle, ...)`). An optional Canvas exporter renders a 1200×630 raster PNG download.',
    formula:
      'Linear CSS = linear-gradient(<deg>deg, <color1> <pos1>%, <color2> <pos2>%, ...) | Radial CSS = radial-gradient(circle, ...)',
    inputsGuide: [
      { field: 'Gradient Type & Angle', explanation: 'Switch between Linear (0–360° slider) and Radial, or browse curated starter presets.' },
      { field: 'Color Stops (2–5 Stops)', explanation: 'Add, remove, reorder, and customize colors and percentage stop offsets.' },
    ],
    outputsGuide: [
      { output: 'Live Preview, CSS Snippet & PNG Download', explanation: 'Full gradient swatch preview, ready-to-paste `background:` CSS rule, and optional PNG wallpaper download.' },
    ],
    examples: [
      {
        label: 'Brand Teal-Navy Linear Gradient',
        input: 'Linear 135° · #12345A 0% -> #16C6C9 100%',
        output: 'background: linear-gradient(135deg, #12345A 0%, #16C6C9 100%);',
      },
      {
        label: '3-Stop Radial Glow',
        input: 'Radial · #0C8588 0% -> #12345A 60% -> #091B30 100%',
        output: 'background: radial-gradient(circle, #0C8588 0%, #12345A 60%, #091B30 100%);',
      },
    ],
    features: [
      'Linear (0–360°) and Radial gradient builders supporting multiple color stops',
      'Curated preset palette library plus random harmonious generator',
      'Instant CSS copy button and 1200×630 PNG export',
    ],
    limitations: [
      'Conic gradients (`conic-gradient`) and repeating gradient functions are outside this visual editor’s scope.',
    ],
    faqs: [
      {
        question: 'Can I add a third or fourth intermediate color stop between my start and end colors?',
        answer: 'Yes. Click Add Color Stop to insert extra stops with adjustable percentage offsets.',
      },
      {
        question: 'What resolution is the exported Gradient PNG image?',
        answer: 'The canvas export generates a crisp 1200×630 pixel PNG image ready for banners, thumbnails, or slide backgrounds.',
      },
      {
        question: 'Does the copied CSS rule work across modern Chrome, Safari, Edge, and Firefox without vendor prefixes?',
        answer: 'Yes. Standard linear-gradient() and radial-gradient() syntax has full unprefixed support across all modern browsers.',
      },
      {
        question: 'How does Gradient Angle 0° vs 90° vs 135° orient colors?',
        answer: '0deg flows bottom-to-top, 90deg flows left-to-right, and 135deg creates a smooth diagonal top-left to bottom-right transition.',
      },
      {
        question: 'How do I keep text readable over a gradient background?',
        answer: 'Check your darkest or lightest gradient stop against text color using our Color Converter WCAG contrast ratio guide.',
      },
    ],
  },
  'password-generator': {
    introduction:
      'The Password Generator creates cryptographically unpredictable passwords directly inside your browser with customizable length (6–64 chars), character pools, ambiguous-character filtering, and entropy bits estimate.',
    howItWorks:
      'Random index selection uses window.crypto.getRandomValues() with rejection sampling to eliminate modulo bias across your combined character pool. At least one character from each enabled class (Uppercase, Lowercase, Numbers, Symbols) is guaranteed when length permits before shuffling via Web Crypto Fisher-Yates.',
    formula:
      'Estimated Entropy (bits) ≈ Length × log2(Pool Size)',
    inputsGuide: [
      { field: 'Length Slider (6–64)', explanation: 'Select password length; 14+ characters are recommended for strong account security.' },
      { field: 'Character Sets & Exclude Ambiguous', explanation: 'Toggle Uppercase, Lowercase, Numbers, Symbols, and optionally exclude confusing glyphs (0, O, 1, l, I).' },
    ],
    outputsGuide: [
      { output: 'Generated Password, Strength Tier & Entropy Bits', explanation: 'Displays generated secret with entropy estimate and one-click Copy button.' },
    ],
    examples: [
      {
        label: 'Standard Strong Web Account Password',
        input: 'Length 16 · Upper + Lower + Numbers + Symbols',
        output: '16-char password (~105 bits entropy) rated Strong',
      },
      {
        label: 'Easy-to-Type Temporary Passcode',
        input: 'Length 12 · Upper + Lower + Numbers · Exclude Ambiguous ON',
        output: '12-char password excluding 0/O/1/l/I (~68 bits entropy)',
      },
    ],
    features: [
      '100% browser Web Crypto randomness (crypto.getRandomValues) with unbiased rejection sampling',
      'Guarantees inclusion of every enabled character set',
      'Option to exclude visually ambiguous characters (0/O/1/l/I)',
    ],
    limitations: [
      'Generated passwords are never saved anywhere—store needed passwords immediately inside your trusted password manager.',
    ],
    faqs: [
      {
        question: 'Why does the Password Generator never transmit or log created passwords?',
        answer: 'All randomness and character assembly execute strictly inside local browser memory via the Web Crypto API—nothing leaves your device.',
      },
      {
        question: 'What does Exclude Ambiguous Characters remove?',
        answer: 'It filters out look-alike glyphs such as digit 0, letter O, digit 1, lowercase l, and uppercase I so manually typed codes are easier to read.',
      },
      {
        question: 'How many bits of entropy is considered strong?',
        answer: 'Under modern brute-force assumptions, ~70+ bits is strong for standard accounts, and 90–110+ bits provides durable long-term security.',
      },
      {
        question: 'What happens if I uncheck all character classes?',
        answer: 'At least one character pool remains required; disabling the final active pool is blocked gracefully with a clear notice.',
      },
      {
        question: 'Does shortening or unchecking ambiguous symbols lower entropy slightly?',
        answer: 'Yes, slightly reducing the pool size lowers bits per character, which you can easily compensate for by adding 1–2 extra characters of length.',
      },
    ],
  },
  'json-formatter-validator': {
    introduction:
      'The JSON Formatter & Validator validates syntax with line/column error hints, pretty-prints raw JSON with 2-space or 4-space indentation, minifies payloads, and optionally sorts object keys alphabetically.',
    howItWorks:
      'Input parses using strict native JSON.parse(), verifying RFC 8259 syntax (double-quoted keys, no trailing commas or comments). Valid payloads re-serialize via JSON.stringify with optional recursive alphabetical key sorting and export to .json file.',
    formula:
      'Validate: JSON.parse(raw) | Format: JSON.stringify(normalized, null, indent) | Minify: indent = 0',
    inputsGuide: [
      { field: 'JSON Input Editor', explanation: 'Paste API responses, config files, or unformatted JSON strings.' },
      { field: 'Format Controls', explanation: 'Choose 2 Spaces, 4 Spaces, or Minify, plus optional Sort Object Keys A–Z.' },
    ],
    outputsGuide: [
      { output: 'Syntax Status Badge, Formatted JSON & Metrics', explanation: 'Displays Valid/Error pinpointing exact character position, formatted JSON output, byte/size comparison, and .json download.' },
    ],
    examples: [
      {
        label: 'Format & Sort API Object',
        input: '{"z":1,"a":{"d":true,"b":2}}',
        output: 'Valid JSON · Sorted keys: {"a":{"b":2,"d":true},"z":1} cleanly indented',
      },
      {
        label: 'Detect Trailing Comma Error',
        input: '{"name": "TooloraHub",}',
        output: 'Invalid JSON syntax error with line/column hint pointing to the trailing comma',
      },
    ],
    features: [
      'Strict RFC 8259 JSON validation with line and position error reporting',
      '2-space, 4-space pretty print, compact Minify, and recursive alphabetical Sort Keys',
      'One-click Copy and .json file download',
    ],
    limitations: [
      'JavaScript object extensions such as single quotes, undefined, or trailing commas (JSON5/JSONC) are rejected per strict JSON specification.',
      'Numbers exceeding 64-bit safe integers behave per standard JS JSON.parse double precision.',
    ],
    faqs: [
      {
        question: 'Why did the validator flag an object that works in JavaScript code?',
        answer: 'Strict JSON (RFC 8259) requires double quotes around all keys and strings and disallows trailing commas or // comments allowed in JS/JSONC.',
      },
      {
        question: 'Does Sort Object Keys reorder array items?',
        answer: 'No. Array element ordering stays strictly preserved—only dictionary object keys sort alphabetically recursively.',
      },
      {
        question: 'How much smaller does Minify make formatted JSON?',
        answer: 'Minifying strips indentation spaces and newlines without altering data values, often reducing API payload size by 20%–40%.',
      },
      {
        question: 'Is my API payload or configuration token ever logged to a server?',
        answer: 'No. Parsing, formatting, key sorting, and downloading happen entirely inside local browser memory.',
      },
      {
        question: 'Can I download the cleaned result directly as a file?',
        answer: 'Yes. Click Download JSON to save formatted.json straight to your device.',
      },
    ],
  },
};
