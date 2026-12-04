import type { ToolDetailContent } from '../toolDetails';

export const TEXT_TOOLS_DETAILS: Record<string, ToolDetailContent> = {
  'word-counter': {
    introduction:
      'The Word Counter measures word counts, character totals with and without spaces, sentence counts, paragraph breaks, line totals, and estimated reading or speaking times as you type or paste.',
    howItWorks:
      'The utility trims outer whitespace and splits contiguous whitespace sequences to count words. Sentences split at terminal punctuation (. ! ?) followed by whitespace or text end, paragraphs split on blank-line blocks, reading time divides word count by 200 WPM, and speaking time divides by 130 WPM.',
    formula:
      'Words = count(tokens split by whitespace) | Reading seconds = ceil((Words / 200) × 60) | Speaking seconds = ceil((Words / 130) × 60)',
    inputsGuide: [
      { field: 'Text Input Area', explanation: 'Paste or type raw prose, drafts, essays, or scripts of any length.' },
      { field: 'Load Sample Text', explanation: 'Inserts a built-in multi-paragraph passage to preview all metric tiles immediately.' },
    ],
    outputsGuide: [
      { output: 'Words & Characters', explanation: 'Displays word count, total characters including whitespace, and characters excluding spaces.' },
      { output: 'Sentences, Paragraphs & Lines', explanation: 'Counts punctuated sentences, blank-line-separated paragraphs, and non-empty newline lines.' },
      { output: 'Reading & Speaking Time', explanation: 'Shows estimated silent reading duration (200 WPM) and spoken delivery time (130 WPM).' },
    ],
    examples: [
      {
        label: 'Short Blog Intro',
        input: 'Simple tools save time.\n\nWrite clearly and check your pacing.',
        output: '11 words · 59 characters · 2 sentences · 2 paragraphs · 4s reading time',
      },
      {
        label: '600-Word Article',
        input: '600-word article pasted from a document',
        output: '600 words · 3m 0s reading time (200 WPM) · 4m 37s speaking time (130 WPM)',
      },
    ],
    features: [
      'Instant live updates for six writing metrics without pressing submit',
      'Parallel reading speed (200 WPM) and speaking pace (130 WPM) estimates',
      'One-click Copy Summary control exporting all counts as plain text',
    ],
    limitations: [
      'Hyphenated phrases such as "well-known" count as one word token.',
      'Abbreviations containing periods mid-sentence (such as "Dr.") can increment the sentence tally.',
      'Reading speed is fixed at 200 WPM here; use the Reading Time Calculator for custom WPM targets.',
    ],
    faqs: [
      {
        question: 'Does the Word Counter count spaces inside the main character total?',
        answer: 'Yes. Total Characters counts letters, digits, punctuation, spaces, and line breaks, while Characters (No Spaces) strips whitespace characters.',
      },
      {
        question: 'Why might my sentence count look higher when text includes abbreviations?',
        answer: 'Sentence splitting looks for periods, question marks, or exclamation points followed by spacing, so abbreviations like e.g. or Dr. act as boundary markers.',
      },
      {
        question: 'What reading speed does the Word Counter use for its estimate?',
        answer: 'Silent reading estimates use 200 words per minute and spoken estimates use 130 words per minute.',
      },
      {
        question: 'How does the Word Counter treat hyphenated words like "step-by-step"?',
        answer: 'Because word tokens split on whitespace rather than hyphens, a connected phrase like step-by-step counts as one word.',
      },
      {
        question: 'Is my pasted manuscript saved or uploaded anywhere?',
        answer: 'No. Every counter runs in your browser tab memory and clears as soon as you reset the box or close the page.',
      },
    ],
  },
  'case-converter': {
    introduction:
      'The Case Converter transforms headlines, prose paragraphs, and programming variable names across nine capitalization styles with zero manual retyping.',
    howItWorks:
      'Prose formats apply locale-safe upper/lower transformations and sentence-boundary capitalization after terminal punctuation. Identifier modes tokenize camel-cased humps, spaces, hyphens, and underscores into clean lowercase tokens before formatting them into camelCase, PascalCase, snake_case, or kebab-case.',
    formula:
      'Identifier normalization = split alphanumeric word groups and camel boundaries -> lowercase tokens -> join with "", "_", or "-"',
    inputsGuide: [
      { field: 'Text Area', explanation: 'Enter plain prose, accidentally capitalized paragraphs, or multi-word labels.' },
      { field: 'Format Buttons', explanation: 'Click any of the nine casing buttons to transform the text inside the editor in place.' },
    ],
    outputsGuide: [
      { output: 'Transformed Text', explanation: 'Updates directly inside the editable box so you can refine or copy immediately.' },
      { output: 'Live Counter Footer', explanation: 'Shows current word and character totals after transformation.' },
    ],
    examples: [
      {
        label: 'Headline to kebab-case',
        input: 'Simple Tools for Everyday Work',
        output: 'simple-tools-for-everyday-work',
      },
      {
        label: 'CAPS LOCK Recovery',
        input: 'CHECK YOUR DRAFT BEFORE SENDING. SAVE TIME DAILY.',
        output: 'Check your draft before sending. Save time daily.',
      },
    ],
    features: [
      'Nine case modes: Sentence, lowercase, UPPERCASE, Title, camelCase, PascalCase, snake_case, kebab-case, alternating',
      'Direct in-place conversion allowing chained edits',
      'Copy Text button for instant clipboard transfer',
    ],
    limitations: [
      'Title Case capitalizes every whitespace-delimited word rather than applying AP or Chicago minor-word exceptions.',
      'Uppercase acronyms inside Sentence case text become lowercase except at sentence starts.',
    ],
    faqs: [
      {
        question: 'Can I convert a regular English phrase directly into camelCase or snake_case?',
        answer: 'Yes. The identifier buttons split spaces and punctuation automatically and join the resulting words into camelCase, PascalCase, snake_case, or kebab-case.',
      },
      {
        question: 'How does Sentence case detect where new sentences start?',
        answer: 'It lowercases the input first and capitalizes the first letter of the text plus the first letter after ., !, or ? punctuation.',
      },
      {
        question: 'Does Title Case leave short words like "of" or "and" lowercase?',
        answer: 'No. Every word token starts with an uppercase letter in Title Case so behavior stays uniform and predictable.',
      },
      {
        question: 'Will converting between code cases preserve special characters like @ or $?',
        answer: 'Identifier conversions strip symbols other than letters and numbers when building valid variable, file, or CSS token names.',
      },
      {
        question: 'Can I undo a conversion if I pick the wrong format?',
        answer: 'Since the original text transforms directly inside the textarea, press Ctrl+Z (or Cmd+Z on macOS) or re-click another format.',
      },
    ],
  },
  'text-cleaner': {
    introduction:
      'The Text Cleaner removes extra spacing, blank lines, tabs, leading/trailing line padding, punctuation, or stray line breaks from text copied out of PDFs, emails, and spreadsheets.',
    howItWorks:
      'Each enabled toggle applies a deterministic pipeline step in sequence: normalizing CRLF line endings, converting tabs to spaces, trimming line ends, collapsing repeated spaces, collapsing multiple blank lines, or optionally removing punctuation or flattening newlines.',
    formula:
      'Output = apply sequential string rules (Line Endings -> Tabs -> Line Trim -> Extra Spaces -> Empty Lines -> Optional Punctuation/Wrap)',
    inputsGuide: [
      { field: 'Raw Text Input', explanation: 'Paste messy text containing double spaces, ragged indentation, or broken PDF wrapping.' },
      { field: 'Cleanup Options', explanation: 'Toggle extra spaces, empty lines, line trimming, tab replacement, line break removal, or punctuation stripping.' },
    ],
    outputsGuide: [
      { output: 'Cleaned Text Preview', explanation: 'Displays the normalized result side by side or stacked cleanly on mobile.' },
      { output: 'Before/After Character Count', explanation: 'Shows how many characters were removed by your active cleanup filters.' },
    ],
    examples: [
      {
        label: 'PDF Spacing Cleanup',
        input: 'Hello   world\tfrom\n\n\n  TooloraHub  ',
        output: 'Hello world from\nTooloraHub',
      },
      {
        label: 'Remove Line Breaks',
        input: 'First line wrapped\nacross multiple rows.',
        output: 'First line wrapped across multiple rows.',
      },
    ],
    features: [
      'Six independent toggles for granular whitespace and punctuation control',
      'Live character reduction summary comparing input vs cleaned output',
      'Instant copy and sample-input loader',
    ],
    limitations: [
      'Flattening all line breaks turns intentional paragraph breaks into spaces unless kept unchecked.',
      'Stripping punctuation removes hyphens, apostrophes, and currency symbols along with periods and commas.',
    ],
    faqs: [
      {
        question: 'Which toggles fix jagged lines pasted from a PDF document?',
        answer: 'Enable Trim Each Line, Collapse Extra Spaces, and Remove All Line Breaks to rejoin hard-wrapped PDF sentences cleanly.',
      },
      {
        question: 'Can I collapse blank lines without deleting single paragraph line breaks?',
        answer: 'Yes. Turn on Collapse Multiple Blank Lines while keeping Remove All Line Breaks switched off.',
      },
      {
        question: 'What does Replace Tabs with Spaces do on indented text?',
        answer: 'Every tab character is replaced with a single space, which pairs with Collapse Extra Spaces to eliminate tab gaps.',
      },
      {
        question: 'Does Remove Punctuation delete numbers or spaces?',
        answer: 'No. Letters, digits, spaces, and line breaks remain intact while standard punctuation marks are removed.',
      },
      {
        question: 'Is there a character size limit for cleaning text?',
        answer: 'There is no hard server cap because cleaning runs locally in browser memory, though very large multi-megabyte pastes depend on device RAM.',
      },
    ],
  },
  'duplicate-line-remover': {
    introduction:
      'The Duplicate Line Remover scans multi-line lists and removes repeated entries while preserving original order or sorting alphabetically.',
    howItWorks:
      'Input splits on newline boundaries into individual lines. Normalization trims outer whitespace (if enabled) and tracks seen line keys in a JavaScript Set using either exact or lowercase comparison, recording duplicates removed and empty lines skipped.',
    formula:
      'Unique Count = size(Set of normalized line keys) | Duplicates Removed = Non-Empty Processed Lines - Unique Lines',
    inputsGuide: [
      { field: 'List Input', explanation: 'Paste newline-separated items such as keywords, email lists, tags, or CSV column entries.' },
      { field: 'Matching Toggles', explanation: 'Configure Ignore Case, Trim Whitespace, Remove Empty Lines, and Sort Alphabetically.' },
    ],
    outputsGuide: [
      { output: 'Deduplicated List', explanation: 'Clean list preserving the first occurrence of every distinct line.' },
      { output: 'Summary Counts', explanation: 'Displays Input Lines, Unique Lines kept, and Duplicates Removed.' },
    ],
    examples: [
      {
        label: 'Case-Insensitive Tag List',
        input: 'react\nReact\ntypescript\nvite\nREACT',
        output: 'react\ntypescript\nvite (3 unique lines, 2 duplicates removed)',
      },
      {
        label: 'Sorted Unique Names',
        input: 'Zain\nBilal\nzain\nAmna',
        output: 'Amna\nBilal\nZain',
      },
    ],
    features: [
      'Case-sensitive and case-insensitive duplicate matching',
      'Optional leading/trailing whitespace trimming before comparing lines',
      'Optional alphabetical sorting and empty-line cleanup',
    ],
    limitations: [
      'Comparison operates line by line; duplicate words inside the same single line are not deduplicated.',
      'Case-insensitive mode keeps the capitalization of whichever matching line appeared first.',
    ],
    faqs: [
      {
        question: 'Which duplicate copy is kept when two lines differ only in uppercase vs lowercase?',
        answer: 'When Ignore Case is enabled, the first appearance in your list is preserved and subsequent casing variations are removed.',
      },
      {
        question: 'Why does Trim Lines Before Comparing help with copied spreadsheet columns?',
        answer: 'Copied cells often contain invisible trailing spaces that make identical words look distinct unless trimmed first.',
      },
      {
        question: 'Does the tool preserve my original list order by default?',
        answer: 'Yes. Original order stays intact unless you explicitly check Sort Unique Lines A–Z.',
      },
      {
        question: 'How are blank lines handled between entries?',
        answer: 'When Remove Blank Lines is active, empty rows are stripped out; otherwise they are treated cleanly according to your filter toggle.',
      },
      {
        question: 'Can I download or copy only the unique lines?',
        answer: 'Use the Copy Unique Lines button above the output panel to copy every deduplicated line to your clipboard.',
      },
    ],
  },
  'character-counter': {
    introduction:
      'The Character Counter breaks down total characters, non-space counts, words, lines, and UTF-8 byte size while checking common social post and SEO metadata limits.',
    howItWorks:
      'Character metrics inspect string length with and without whitespace, measure exact UTF-8 byte count using TextEncoder, and compare length against reference platform targets such as SEO meta title (60), SEO meta description (160), and short post limits (280).',
    formula:
      'Remaining = Platform Limit - Total Characters | UTF-8 Bytes = new TextEncoder().encode(text).length',
    inputsGuide: [
      { field: 'Text Input', explanation: 'Type or paste headlines, meta descriptions, ad copy, SMS drafts, or social captions.' },
      { field: 'Target Character Limit', explanation: 'Pick a preset limit or enter any custom maximum character length.' },
    ],
    outputsGuide: [
      { output: 'Character & Byte Counters', explanation: 'Shows characters with spaces, characters without spaces, words, lines, and UTF-8 bytes.' },
      { output: 'Platform Progress Bars', explanation: 'Visualizes usage and remaining allowance against SEO title, SEO description, and custom limits.' },
    ],
    examples: [
      {
        label: 'SEO Meta Description',
        input: 'Use 50 free online tools at TooloraHub for fast math, finance, text, date, and web formatting in your browser.',
        output: '108 characters · 91 no-space characters · 108 UTF-8 bytes · 52 left for 160-char SEO limit',
      },
      {
        label: 'Emoji UTF-8 Byte Check',
        input: 'Hi 👋',
        output: '5 JS characters · 7 UTF-8 bytes (emojis use 4 UTF-8 bytes)',
      },
    ],
    features: [
      'Real-time UTF-8 byte measurement alongside JavaScript character counts',
      'Simultaneous progress gauges for SEO titles, descriptions, and social lengths',
      'Customizable character budget alert when text exceeds your limit',
    ],
    limitations: [
      'Some multi-byte emojis occupy 2 UTF-16 code units in JavaScript string length even though visually one glyph.',
      'External social or SMS gateways may count URL shorteners or Unicode segments differently.',
    ],
    faqs: [
      {
        question: 'Why does UTF-8 Byte Size differ from Character Count for emojis or accented letters?',
        answer: 'Plain ASCII letters use 1 byte in UTF-8, while accented characters use 2 bytes and emojis typically require 4 UTF-8 bytes.',
      },
      {
        question: 'Can I check custom length budgets outside the preset SEO limits?',
        answer: 'Yes. Update the custom target field to test any character limit for forms, database fields, or titles.',
      },
      {
        question: 'Are line breaks included in total character count?',
        answer: 'Yes. Each newline adds one character in Total Characters and zero characters in Characters (No Spaces).',
      },
      {
        question: 'Do search engines enforce a strict 160-character meta description rule?',
        answer: 'No, 60 characters for titles and 155–160 characters for descriptions are widely used readability guidelines because search snippets truncate longer pixel widths.',
      },
      {
        question: 'Does clearing the editor reset my custom target limit?',
        answer: 'Clearing erases only the text box while keeping your selected target budget active.',
      },
    ],
  },
  'text-diff-checker': {
    introduction:
      'The Text Diff Checker compares two versions of a draft, configuration file, or list line by line and highlights added, removed, and unchanged lines.',
    howItWorks:
      'The diff engine splits both Original and Modified blocks into line arrays, optionally ignores case or outer whitespace per line, and applies a longest-common-subsequence (LCS) dynamic alignment matrix to show minimal additions (+), removals (-), and matching lines.',
    formula:
      'LCS Line Alignment: DP[i][j] matches identical normalized lines; Added = lines only in Revised, Removed = lines only in Original',
    inputsGuide: [
      { field: 'Original Text', explanation: 'Paste the baseline version before edits.' },
      { field: 'Modified Text', explanation: 'Paste the updated text you want to compare against the original.' },
      { field: 'Comparison Toggles', explanation: 'Enable Ignore Case or Ignore Outer Spaces to skip trivial formatting changes.' },
    ],
    outputsGuide: [
      { output: 'Unified Line Diff', explanation: 'Marks deleted lines with - (red tint), inserted lines with + (green tint), and unchanged context lines.' },
      { output: 'Change Totals', explanation: 'Counts added lines, removed lines, and unchanged lines.' },
    ],
    examples: [
      {
        label: 'Config Update Diff',
        input: 'Original: "port=3000\\nmode=dev" | Modified: "port=3000\\nmode=production"',
        output: '1 unchanged line (port=3000), 1 removed (- mode=dev), 1 added (+ mode=production)',
      },
      {
        label: 'Ignore Trailing Spaces',
        input: 'Original: "Hello   " | Modified: "Hello" (with Trim Spaces on)',
        output: '0 differences detected (matched as unchanged)',
      },
    ],
    features: [
      'Accurate line-level LCS comparison with line numbers',
      'Optional Ignore Case and Trim Whitespace switches',
      'Clear color-plus-symbol indicators (+ / -) for added and removed rows',
    ],
    limitations: [
      'Highlights run line by line rather than sub-character highlights inside a modified sentence.',
      'Very large inputs above several thousand lines fall back safely to linear index alignment to keep browser rendering smooth.',
    ],
    faqs: [
      {
        question: 'How do I tell added lines apart from deleted lines without relying solely on color?',
        answer: 'Every changed row is prefixed with a clear + badge for additions and a - badge for removals alongside line numbers.',
      },
      {
        question: 'Can I compare two lists ignoring uppercase vs lowercase capitalization?',
        answer: 'Yes. Toggle Ignore Case on so differences in letter capitalization do not trigger false modifications.',
      },
      {
        question: 'Why would I enable Ignore Whitespace?',
        answer: 'When pasting from different editors, trailing spaces often vary; trimming spaces hides invisible whitespace noise.',
      },
      {
        question: 'Does Swapping Inputs swap the direction of additions and removals?',
        answer: 'Yes. Reversing Original and Modified flips what appears as added (+) versus removed (-).',
      },
      {
        question: 'Are compared source snippets sent over the network?',
        answer: 'No. Comparisons run completely inside your browser tab.',
      },
    ],
  },
  'line-counter': {
    introduction:
      'The Line Counter counts total lines, non-empty lines, blank lines, average characters per line, and longest line length for code snippets, CSV exports, and logs.',
    howItWorks:
      'Input text splits on universal line endings (/\\r\\n|\\r|\\n/). It iterates every line to tally empty vs populated rows, computes the shortest and longest line lengths, and optionally inspects a specific target line.',
    formula:
      'Total Lines = splitLines.length | Empty Lines = lines where trim() === "" | Avg Length = sum(line.length) / NonEmptyLines',
    inputsGuide: [
      { field: 'Multi-Line Text', explanation: 'Paste logs, lists, CSV rows, poem stanzas, or source files.' },
      { field: 'Trim Empty Check', explanation: 'Controls whether lines containing only spaces count as blank.' },
    ],
    outputsGuide: [
      { output: 'Line Statistics', explanation: 'Shows Total Lines, Non-Empty Lines, Blank Lines, Shortest Line, and Longest Line length.' },
      { output: 'Numbered Preview', explanation: 'Optional preview displaying line numbers alongside each line.' },
    ],
    examples: [
      {
        label: '4-Line Snippet with 1 Blank Row',
        input: 'alpha\n\nbeta\ngamma',
        output: '4 total lines · 3 non-empty · 1 empty · longest line 5 chars',
      },
      {
        label: 'Whitespace-Only Line Check',
        input: 'item 1\n   \nitem 2',
        output: '3 total lines · 2 non-empty · 1 whitespace-blank line',
      },
    ],
    features: [
      'Handles Windows (CRLF), macOS/Linux (LF), and legacy CR line breaks cleanly',
      'Tracks non-empty vs blank lines separately',
      'Identifies longest and average line lengths for width formatting',
    ],
    limitations: [
      'A trailing newline at the very end of text creates an extra empty final row as expected in raw line counts.',
      'Soft-wrapped lines inside a narrow screen count as one logical line until a real newline character occurs.',
    ],
    faqs: [
      {
        question: 'Does a line containing only spaces count as an empty line?',
        answer: 'Yes. When trimming whitespace-only rows is active, lines with only spaces or tabs count under Blank Lines rather than Populated Lines.',
      },
      {
        question: 'Why does pressing Enter at the very end add one extra empty line?',
        answer: 'A trailing newline starts a new line row at the end of the file, which increments Total Lines by one empty row.',
      },
      {
        question: 'How does soft word-wrapping affect the line count?',
        answer: 'Visual wrapping in your browser box does not alter the line count—only actual Enter / newline characters separate lines.',
      },
      {
        question: 'Does Longest Line include spaces inside that line?',
        answer: 'Yes. Line character lengths measure every character present between newline boundaries.',
      },
      {
        question: 'Does the Line Counter support pasted log files with Windows CRLF endings?',
        answer: 'Yes. Both \\r\\n and \\n breaks split identically without leaving stray carriage-return characters.',
      },
    ],
  },
  'word-frequency-counter': {
    introduction:
      'The Word Frequency Counter analyzes articles, essays, and transcripts to rank which words appear most often alongside their percentage share of total words.',
    howItWorks:
      'Words are extracted using Unicode letter/digit matching, optionally lowercased so "Tool" and "tool" merge together, and filtered against an optional English stop-word list ("the", "and", "is") and minimum word length threshold before sorting by frequency.',
    formula:
      'Share (%) = (Word Occurrences / Total Extracted Words) × 100',
    inputsGuide: [
      { field: 'Text Input', explanation: 'Paste drafts, landing copy, customer feedback, or notes for keyword density analysis.' },
      { field: 'Stop-Word & Length Filters', explanation: 'Toggle Ignore Common Stop Words, Case Sensitivity, and minimum character length.' },
    ],
    outputsGuide: [
      { output: 'Ranked Frequency Table', explanation: 'Lists each unique word, occurrence count, percentage bar, and CSV export option.' },
      { output: 'Vocabulary Summary', explanation: 'Displays Total Words, Unique Words, and lexical variety percentage.' },
    ],
    examples: [
      {
        label: 'Draft Repetition Check',
        input: 'Fast tools make fast work with simple tools.',
        output: 'fast: 2 (25.0%) · tools: 2 (25.0%) · make: 1 · work: 1',
      },
      {
        label: 'Filtering Stop Words',
        input: 'The quick tool and the clean output (Ignore Stop Words ON)',
        output: 'Excludes "the" and "and"; highlights quick, tool, clean, output',
      },
    ],
    features: [
      'One-click English stop-word filtering to spotlight meaningful terms',
      'Minimum word length selector and case-insensitive grouping',
      'One-click CSV export of word frequencies',
    ],
    limitations: [
      'Built-in stop-word list covers common English filler words rather than non-English stop words.',
      'Stemming is not applied—singular and plural nouns (e.g., "tool" vs "tools") appear separately.',
    ],
    faqs: [
      {
        question: 'What does Ignore Common Stop Words exclude?',
        answer: 'It filters out high-frequency filler words such as the, and, of, in, to, is, and for so topical keywords stand out.',
      },
      {
        question: 'Are plural and singular forms combined automatically?',
        answer: 'No. Words are matched as exact tokens after lowercasing, so tool and tools are tallied separately.',
      },
      {
        question: 'How is the percentage column calculated?',
        answer: 'Each word count is divided by the total number of non-filtered words analyzed.',
      },
      {
        question: 'Can I export the word counts for a spreadsheet?',
        answer: 'Yes. Click Export CSV or Copy Summary to save the ranked list.',
      },
      {
        question: 'Does punctuation next to a word affect its count?',
        answer: 'No. Trailing commas, periods, and quotes are stripped cleanly before counting.',
      },
    ],
  },
  'lorem-ipsum-generator': {
    introduction:
      'The Lorem Ipsum Generator produces clean Latin placeholder paragraphs, sentences, or word blocks for wireframes, UI layouts, and print mockups.',
    howItWorks:
      'Sentences are assembled deterministically or randomly from classic Lorem Ipsum vocabulary pools according to your requested unit type (Paragraphs, Sentences, or Words), with an optional toggle to begin with the standard "Lorem ipsum dolor sit amet" opening.',
    formula:
      'Output Size = Quantity × Unit (Paragraph = 4–6 sentences; Sentence = 8–14 words; Word = exact token count)',
    inputsGuide: [
      { field: 'Unit Type', explanation: 'Choose Paragraphs, Sentences, or individual Words.' },
      { field: 'Amount', explanation: 'Set the count within safe bounds to match your layout space.' },
      { field: 'Start with Classic Opening', explanation: 'Starts the first line with "Lorem ipsum dolor sit amet, consectetur adipiscing elit."' },
    ],
    outputsGuide: [
      { output: 'Generated Placeholder Copy', explanation: 'Ready-to-paste clean text with live word/character summary.' },
    ],
    examples: [
      {
        label: '3 Short Sentences',
        input: 'Unit: Sentences, Count: 3, Classic opening: ON',
        output: 'Three Latin placeholder sentences beginning with "Lorem ipsum dolor sit amet..."',
      },
      {
        label: '15 Exact Words',
        input: 'Unit: Words, Count: 15',
        output: 'Exact 15-word placeholder phrase ideal for UI card subtitles.',
      },
    ],
    features: [
      'Supports Paragraphs, Sentences, and exact Word counts',
      'Optional classic opening toggle and HTML <p> wrapper option',
      'One-click Regenerate and Copy controls',
    ],
    limitations: [
      'Lorem Ipsum intentionally uses non-meaningful Latin words to test layout rather than represent real editorial copy.',
    ],
    faqs: [
      {
        question: 'When should I generate Words vs Paragraphs?',
        answer: 'Use Words for strict button labels or headlines, Sentences for card summaries, and Paragraphs for long-form page mockups.',
      },
      {
        question: 'Can I wrap paragraphs in HTML <p> tags automatically?',
        answer: 'Yes. Toggle HTML paragraph tags if you are pasting placeholder blocks straight into an HTML template.',
      },
      {
        question: 'Does clicking Regenerate create fresh variations?',
        answer: 'Yes. Regenerate produces a newly shuffled arrangement from the placeholder vocabulary while keeping your count settings.',
      },
      {
        question: 'Why do designers use Lorem Ipsum instead of repeating "text here"?',
        answer: 'Lorem Ipsum mimics realistic word-length distribution so visual typography and line wrapping reflect real copy closely.',
      },
      {
        question: 'Is there any copyright restriction on generated Lorem Ipsum text?',
        answer: 'No. Standard Lorem Ipsum placeholder text is completely free to use in mockups and templates.',
      },
    ],
  },
  'text-reverser': {
    introduction:
      'The Text Reverser flips character sequences, reverses word order, mirrors individual words, or reverses line order across multi-line text.',
    howItWorks:
      'Character reversal uses Array.from(text) (Unicode spread) so emojis and surrogate pairs stay intact without garbling. Word-order reversal splits words across spacing, and line-order reversal splits rows on newlines before reversing array sequence.',
    formula:
      'Characters: Array.from(str).reverse().join("") | Words: words.reverse().join(" ") | Lines: lines.reverse().join("\\n")',
    inputsGuide: [
      { field: 'Text Input', explanation: 'Type any word, phrase, sentence, or multi-line list.' },
      { field: 'Reversal Mode', explanation: 'Pick Reverse Characters, Reverse Word Order, Reverse Each Word, or Reverse Lines.' },
    ],
    outputsGuide: [
      { output: 'Reversed Text Output', explanation: 'Displays transformed result alongside a Palindrome check when testing single phrases.' },
    ],
    examples: [
      {
        label: 'Reverse Characters',
        input: 'TooloraHub 🚀',
        output: '🚀 buHarolooT',
      },
      {
        label: 'Reverse Word Order',
        input: 'Simple tools save time',
        output: 'time save tools Simple',
      },
    ],
    features: [
      'Four reversal modes: Characters, Word Order, Each Word Individually, and Line Order',
      'Unicode-aware splitting preserving emojis safely',
      'One-click Swap / Copy controls',
    ],
    limitations: [
      'Advanced multi-codepoint emoji sequences with skin-tone modifiers may split into base glyph + modifier codepoint.',
    ],
    faqs: [
      {
        question: 'What is the difference between Reverse Word Order and Reverse Each Word?',
        answer: 'Reverse Word Order keeps each word spelled normally while flipping word sequence ("one two" -> "two one"), whereas Reverse Each Word flips letters inside each word while keeping position ("one two" -> "eno owt").',
      },
      {
        question: 'Does reversing characters break standard emojis?',
        answer: 'No. Splitting via Array.from preserves standard UTF-16 surrogate emoji pairs cleanly.',
      },
      {
        question: 'Can I reverse a ranked list from bottom to top?',
        answer: 'Yes. Select Reverse Line Order to flip lines top-to-bottom without altering words on each line.',
      },
      {
        question: 'Can I feed reversed text back in to restore the original?',
        answer: 'Yes. Clicking Reverse Characters or Reverse Lines twice returns the exact original string.',
      },
      {
        question: 'Does this check palindromes automatically?',
        answer: 'Yes. When your text reads identically forward and backward (ignoring casing and punctuation where supported), the tool notes the match.',
      },
    ],
  },
  'line-break-formatter': {
    introduction:
      'The Line Break Formatter unwraps hard line breaks into clean single paragraphs, converts paragraphs into line-separated blocks, or joins lines with custom separators.',
    howItWorks:
      'In Unwrap / Join modes, contiguous lines split on newlines and merge using your chosen delimiter (space, comma, semicolon, pipe, or blank line), with an option to preserve double-newline paragraph breaks when unwrapping copied documents.',
    formula:
      'Unwrap = replace single \\n with " " while preserving \\n\\n paragraphs | Split = break text at sentences or fixed widths',
    inputsGuide: [
      { field: 'Source Text', explanation: 'Paste wrapped email chains, PDF excerpts, or line-separated tags.' },
      { field: 'Format Mode & Delimiter', explanation: 'Choose Remove Single Line Breaks (Keep Paragraphs), Remove All Line Breaks, Split Sentences to Lines, or Join with Custom Separator.' },
    ],
    outputsGuide: [
      { output: 'Formatted Text', explanation: 'Updates live with line count before and after transformation.' },
    ],
    examples: [
      {
        label: 'Unwrap PDF Paragraph',
        input: 'Line one breaks early\nhere.\n\nSecond paragraph starts\nhere.',
        output: 'Line one breaks early here.\n\nSecond paragraph starts here.',
      },
      {
        label: 'Join Column with Commas',
        input: 'apples\noranges\nbananas',
        output: 'apples, oranges, bananas',
      },
    ],
    features: [
      'Smart PDF unwrapping that preserves intentional blank-line paragraph separations',
      'Sentence-per-line splitter and comma/pipe/semicolon list joiner',
      'Live line reduction summary and instant copy',
    ],
    limitations: [
      'Hyphenated words broken across PDF line endings remain joined cleanly only if spaces rather than hard hyphens separated lines.',
    ],
    faqs: [
      {
        question: 'How does Preserve Paragraphs keep real paragraph breaks while removing awkward line wraps?',
        answer: 'Single newlines inside a paragraph become spaces, while double blank lines remain intact as true paragraph dividers.',
      },
      {
        question: 'Can I convert a vertical column of keywords into a comma-separated line?',
        answer: 'Yes. Select Join Lines with Comma (or custom delimiter) to output a clean single-line list.',
      },
      {
        question: 'How does Split by Sentences work?',
        answer: 'It inserts a newline after terminal punctuation (. ! ?) so every sentence sits on its own row for easier proofreading.',
      },
      {
        question: 'Are empty rows ignored when joining lines with a comma?',
        answer: 'Yes, you can trim blank lines so stray commas do not appear at empty rows.',
      },
      {
        question: 'Does this modify text on my clipboard automatically?',
        answer: 'No. Your clipboard only updates when you explicitly click Copy Result.',
      },
    ],
  },
  'list-sorter-randomizer': {
    introduction:
      'The List Sorter & Randomizer organizes any line-by-line list alphabetically, numerically, by character length, in reverse, or shuffled randomly using Fisher-Yates randomization.',
    howItWorks:
      'Lines split on newlines and optionally trim whitespace or deduplicate first. Alphabetical mode uses localeCompare, Numeric mode extracts numeric values cleanly, Length mode sorts by character length, and Shuffle applies unbiased Fisher-Yates swaps using browser randomness.',
    formula:
      'Fisher-Yates Shuffle: for i = n-1 down to 1, swap list[i] with list[randomIndex(0..i)]',
    inputsGuide: [
      { field: 'List Textarea', explanation: 'Enter one list entry per line (names, tasks, scores, or numbers).' },
      { field: 'Sort / Randomize Controls', explanation: 'Pick A–Z, Z–A, Numeric Asc/Desc, Length, Reverse, or Shuffle Order, plus optional Deduplicate.' },
    ],
    outputsGuide: [
      { output: 'Ordered List', explanation: 'Displays reordered entries with item count and one-click random Pick Winner option.' },
    ],
    examples: [
      {
        label: 'Numeric Ascending',
        input: '100\n25\n5\n42',
        output: '5\n25\n42\n100',
      },
      {
        label: 'Alphabetical A–Z Deduplicated',
        input: 'Banana\nApple\nbanana\nCherry',
        output: 'Apple\nBanana\nCherry',
      },
    ],
    features: [
      'Alphabetical, natural numeric, character-length, reverse, and unbiased shuffle modes',
      'Built-in duplicate line and blank line removal options',
      'Bonus single random entry picker for raffles or tiebreakers',
    ],
    limitations: [
      'Numeric sorting assumes rows begin with or contain parseable numbers; pure text lines fall back alphabetically.',
    ],
    faqs: [
      {
        question: 'Why does Numeric Sort differ from Alphabetical Sort on numbers like 10 and 2?',
        answer: 'Alphabetical sorting treats text character by character (so "10" comes before "2"), whereas Numeric Sort evaluates 2 as smaller than 10.',
      },
      {
        question: 'How does the Shuffle mode keep randomization fair?',
        answer: 'It runs the Fisher-Yates shuffle algorithm so every permutation of your list has equal probability.',
      },
      {
        question: 'Can I remove duplicates at the same time as sorting?',
        answer: 'Yes. Toggle Remove Duplicates to deduplicate matching lines before sorting or shuffling.',
      },
      {
        question: 'How do I sort a list by shortest word or line first?',
        answer: 'Select Length (Shortest First) to order items by character count ascending.',
      },
      {
        question: 'Can I pick just one random winner from my list without reordering the whole list?',
        answer: 'Use the Pick Random Item action to highlight one randomly chosen line cleanly.',
      },
    ],
  },
};
