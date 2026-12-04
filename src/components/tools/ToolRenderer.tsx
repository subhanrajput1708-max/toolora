import { lazy, Suspense, type ComponentType } from 'react';

type ToolModule = Record<string, ComponentType>;
type ToolModuleLoader = () => Promise<ToolModule>;

const loadTextWritingTools: ToolModuleLoader = () =>
  import('./TextWritingTools') as Promise<ToolModule>;
const loadWebInternetTools: ToolModuleLoader = () =>
  import('./WebInternetTools') as Promise<ToolModule>;
const loadEverydayCalculators: ToolModuleLoader = () =>
  import('./EverydayCalculatorTools') as Promise<ToolModule>;
const loadFileProductivityTools: ToolModuleLoader = () =>
  import('./FileProductivityTools') as Promise<ToolModule>;
const loadNewTextTools: ToolModuleLoader = () =>
  import('./NewTextTools') as Promise<ToolModule>;
const loadNewFinanceTools: ToolModuleLoader = () =>
  import('./NewCalculatorFinanceTools') as Promise<ToolModule>;
const loadNewConversionTools: ToolModuleLoader = () =>
  import('./NewDateTimeConversionTools') as Promise<ToolModule>;
const loadNewProductivityTools: ToolModuleLoader = () =>
  import('./NewProductivityWebTools') as Promise<ToolModule>;

const ALL_TOOL_LOADERS: ReadonlyArray<ToolModuleLoader> = [
  loadTextWritingTools,
  loadWebInternetTools,
  loadEverydayCalculators,
  loadFileProductivityTools,
  loadNewTextTools,
  loadNewFinanceTools,
  loadNewConversionTools,
  loadNewProductivityTools,
];

const SLUG_TO_LOADER: Record<string, ToolModuleLoader> = {
  'word-counter': loadTextWritingTools,
  'case-converter': loadTextWritingTools,
  'text-cleaner': loadTextWritingTools,
  'duplicate-line-remover': loadTextWritingTools,
  'character-counter': loadTextWritingTools,
  'text-diff-checker': loadTextWritingTools,
  'line-counter': loadTextWritingTools,
  'word-frequency-counter': loadTextWritingTools,
  'slug-generator': loadWebInternetTools,
  'url-encoder-decoder': loadWebInternetTools,
  'html-entity-converter': loadWebInternetTools,
  'qr-code-generator': loadWebInternetTools,
  'percentage-calculator': loadEverydayCalculators,
  'discount-calculator': loadEverydayCalculators,
  'age-calculator': loadEverydayCalculators,
  'date-difference-calculator': loadEverydayCalculators,
  'unit-converter': loadEverydayCalculators,
  'time-calculator': loadEverydayCalculators,
  'lorem-ipsum-generator': loadFileProductivityTools,
  'reading-time-calculator': loadFileProductivityTools,
  'text-reverser': loadFileProductivityTools,
  'gradient-generator': loadFileProductivityTools,
  'line-break-formatter': loadNewTextTools,
  'list-sorter-randomizer': loadNewTextTools,
  'average-calculator': loadNewFinanceTools,
  'ratio-calculator': loadNewFinanceTools,
  'fraction-percentage-converter': loadNewFinanceTools,
  'bmi-calculator': loadNewFinanceTools,
  'fuel-trip-cost-calculator': loadNewFinanceTools,
  'tip-calculator': loadNewFinanceTools,
  'loan-emi-calculator': loadNewFinanceTools,
  'compound-interest-calculator': loadNewFinanceTools,
  'profit-margin-calculator': loadNewFinanceTools,
  'add-days-to-date': loadNewConversionTools,
  'week-number-calculator': loadNewConversionTools,
  'countdown-timer': loadNewConversionTools,
  'length-converter': loadNewConversionTools,
  'weight-converter': loadNewConversionTools,
  'temperature-converter': loadNewConversionTools,
  'data-storage-converter': loadNewConversionTools,
  'color-converter': loadNewConversionTools,
  'number-base-converter': loadNewConversionTools,
  'pomodoro-timer': loadNewProductivityTools,
  'stopwatch': loadNewProductivityTools,
  'checklist-maker': loadNewProductivityTools,
  'simple-task-planner': loadNewProductivityTools,
  'notes-formatter': loadNewProductivityTools,
  'random-number-generator': loadNewProductivityTools,
  'password-generator': loadNewProductivityTools,
  'json-formatter-validator': loadNewProductivityTools,
};

const resolvedToolModules = new Map<ToolModuleLoader, ToolModule>();

async function ensureToolModuleLoaded(loader: ToolModuleLoader): Promise<ToolModule> {
  const cached = resolvedToolModules.get(loader);
  if (cached) return cached;
  const mod = await loader();
  resolvedToolModules.set(loader, mod);
  return mod;
}

export async function preloadToolBySlug(slug: string): Promise<void> {
  const loader = SLUG_TO_LOADER[slug];
  if (!loader) return;
  await ensureToolModuleLoaded(loader);
}

export async function preloadAllToolModules(): Promise<void> {
  await Promise.all(ALL_TOOL_LOADERS.map((loader) => ensureToolModuleLoaded(loader)));
}

function ToolLoadingFallback() {
  return (
    <div
      className="py-12 text-center text-sm text-[#4D627D] dark:text-[#9EB3CC]"
      role="status"
      aria-live="polite"
    >
      Loading tool interface...
    </div>
  );
}

function createSplitTool(loader: ToolModuleLoader, exportName: string): ComponentType {
  const LazyComp = lazy(async () => {
    const mod = await ensureToolModuleLoaded(loader);
    return { default: mod[exportName] };
  });

  return function SplitTool() {
    const resolved = resolvedToolModules.get(loader);
    if (resolved) {
      const SyncComp = resolved[exportName];
      return <SyncComp />;
    }
    return (
      <Suspense fallback={<ToolLoadingFallback />}>
        <LazyComp />
      </Suspense>
    );
  };
}

const WordCounterTool = createSplitTool(loadTextWritingTools, 'WordCounterTool');
const CaseConverterTool = createSplitTool(loadTextWritingTools, 'CaseConverterTool');
const TextCleanerTool = createSplitTool(loadTextWritingTools, 'TextCleanerTool');
const DuplicateLineRemoverTool = createSplitTool(loadTextWritingTools, 'DuplicateLineRemoverTool');
const CharacterCounterTool = createSplitTool(loadTextWritingTools, 'CharacterCounterTool');
const TextDiffCheckerTool = createSplitTool(loadTextWritingTools, 'TextDiffCheckerTool');
const LineCounterTool = createSplitTool(loadTextWritingTools, 'LineCounterTool');
const WordFrequencyCounterTool = createSplitTool(loadTextWritingTools, 'WordFrequencyCounterTool');

const SlugGeneratorTool = createSplitTool(loadWebInternetTools, 'SlugGeneratorTool');
const UrlEncoderDecoderTool = createSplitTool(loadWebInternetTools, 'UrlEncoderDecoderTool');
const HtmlEntityConverterTool = createSplitTool(loadWebInternetTools, 'HtmlEntityConverterTool');
const QrCodeGeneratorTool = createSplitTool(loadWebInternetTools, 'QrCodeGeneratorTool');

const PercentageCalculatorTool = createSplitTool(loadEverydayCalculators, 'PercentageCalculatorTool');
const DiscountCalculatorTool = createSplitTool(loadEverydayCalculators, 'DiscountCalculatorTool');
const AgeCalculatorTool = createSplitTool(loadEverydayCalculators, 'AgeCalculatorTool');
const DateDifferenceCalculatorTool = createSplitTool(loadEverydayCalculators, 'DateDifferenceCalculatorTool');
const UnitConverterTool = createSplitTool(loadEverydayCalculators, 'UnitConverterTool');
const TimeCalculatorTool = createSplitTool(loadEverydayCalculators, 'TimeCalculatorTool');

const LoremIpsumGeneratorTool = createSplitTool(loadFileProductivityTools, 'LoremIpsumGeneratorTool');
const ReadingTimeCalculatorTool = createSplitTool(loadFileProductivityTools, 'ReadingTimeCalculatorTool');
const TextReverserTool = createSplitTool(loadFileProductivityTools, 'TextReverserTool');
const GradientGeneratorTool = createSplitTool(loadFileProductivityTools, 'GradientGeneratorTool');

const LineBreakFormatterTool = createSplitTool(loadNewTextTools, 'LineBreakFormatterTool');
const ListSorterRandomizerTool = createSplitTool(loadNewTextTools, 'ListSorterRandomizerTool');

const AverageCalculatorTool = createSplitTool(loadNewFinanceTools, 'AverageCalculatorTool');
const RatioCalculatorTool = createSplitTool(loadNewFinanceTools, 'RatioCalculatorTool');
const FractionPercentageConverterTool = createSplitTool(loadNewFinanceTools, 'FractionPercentageConverterTool');
const BmiCalculatorTool = createSplitTool(loadNewFinanceTools, 'BmiCalculatorTool');
const FuelTripCostCalculatorTool = createSplitTool(loadNewFinanceTools, 'FuelTripCostCalculatorTool');
const TipCalculatorTool = createSplitTool(loadNewFinanceTools, 'TipCalculatorTool');
const LoanEmiCalculatorTool = createSplitTool(loadNewFinanceTools, 'LoanEmiCalculatorTool');
const CompoundInterestCalculatorTool = createSplitTool(loadNewFinanceTools, 'CompoundInterestCalculatorTool');
const ProfitMarginCalculatorTool = createSplitTool(loadNewFinanceTools, 'ProfitMarginCalculatorTool');

const AddDaysToDateTool = createSplitTool(loadNewConversionTools, 'AddDaysToDateTool');
const WeekNumberCalculatorTool = createSplitTool(loadNewConversionTools, 'WeekNumberCalculatorTool');
const CountdownTimerTool = createSplitTool(loadNewConversionTools, 'CountdownTimerTool');
const LengthConverterTool = createSplitTool(loadNewConversionTools, 'LengthConverterTool');
const WeightConverterTool = createSplitTool(loadNewConversionTools, 'WeightConverterTool');
const TemperatureConverterTool = createSplitTool(loadNewConversionTools, 'TemperatureConverterTool');
const DataStorageConverterTool = createSplitTool(loadNewConversionTools, 'DataStorageConverterTool');
const ColorConverterTool = createSplitTool(loadNewConversionTools, 'ColorConverterTool');
const NumberBaseConverterTool = createSplitTool(loadNewConversionTools, 'NumberBaseConverterTool');

const PomodoroTimerTool = createSplitTool(loadNewProductivityTools, 'PomodoroTimerTool');
const StopwatchTool = createSplitTool(loadNewProductivityTools, 'StopwatchTool');
const ChecklistMakerTool = createSplitTool(loadNewProductivityTools, 'ChecklistMakerTool');
const SimpleTaskPlannerTool = createSplitTool(loadNewProductivityTools, 'SimpleTaskPlannerTool');
const NotesFormatterTool = createSplitTool(loadNewProductivityTools, 'NotesFormatterTool');
const RandomNumberGeneratorTool = createSplitTool(loadNewProductivityTools, 'RandomNumberGeneratorTool');
const PasswordGeneratorTool = createSplitTool(loadNewProductivityTools, 'PasswordGeneratorTool');
const JsonFormatterValidatorTool = createSplitTool(loadNewProductivityTools, 'JsonFormatterValidatorTool');

export function ToolRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case 'word-counter':
      return <WordCounterTool />;
    case 'case-converter':
      return <CaseConverterTool />;
    case 'text-cleaner':
      return <TextCleanerTool />;
    case 'duplicate-line-remover':
      return <DuplicateLineRemoverTool />;
    case 'character-counter':
      return <CharacterCounterTool />;
    case 'text-diff-checker':
      return <TextDiffCheckerTool />;
    case 'line-counter':
      return <LineCounterTool />;
    case 'word-frequency-counter':
      return <WordFrequencyCounterTool />;
    case 'slug-generator':
      return <SlugGeneratorTool />;
    case 'url-encoder-decoder':
      return <UrlEncoderDecoderTool />;
    case 'html-entity-converter':
      return <HtmlEntityConverterTool />;
    case 'qr-code-generator':
      return <QrCodeGeneratorTool />;
    case 'percentage-calculator':
      return <PercentageCalculatorTool />;
    case 'discount-calculator':
      return <DiscountCalculatorTool />;
    case 'age-calculator':
      return <AgeCalculatorTool />;
    case 'date-difference-calculator':
      return <DateDifferenceCalculatorTool />;
    case 'unit-converter':
      return <UnitConverterTool />;
    case 'time-calculator':
      return <TimeCalculatorTool />;
    case 'lorem-ipsum-generator':
      return <LoremIpsumGeneratorTool />;
    case 'reading-time-calculator':
      return <ReadingTimeCalculatorTool />;
    case 'text-reverser':
      return <TextReverserTool />;
    case 'gradient-generator':
      return <GradientGeneratorTool />;
    case 'line-break-formatter':
      return <LineBreakFormatterTool />;
    case 'list-sorter-randomizer':
      return <ListSorterRandomizerTool />;
    case 'average-calculator':
      return <AverageCalculatorTool />;
    case 'ratio-calculator':
      return <RatioCalculatorTool />;
    case 'fraction-percentage-converter':
      return <FractionPercentageConverterTool />;
    case 'bmi-calculator':
      return <BmiCalculatorTool />;
    case 'fuel-trip-cost-calculator':
      return <FuelTripCostCalculatorTool />;
    case 'tip-calculator':
      return <TipCalculatorTool />;
    case 'loan-emi-calculator':
      return <LoanEmiCalculatorTool />;
    case 'compound-interest-calculator':
      return <CompoundInterestCalculatorTool />;
    case 'profit-margin-calculator':
      return <ProfitMarginCalculatorTool />;
    case 'add-days-to-date':
      return <AddDaysToDateTool />;
    case 'week-number-calculator':
      return <WeekNumberCalculatorTool />;
    case 'countdown-timer':
      return <CountdownTimerTool />;
    case 'length-converter':
      return <LengthConverterTool />;
    case 'weight-converter':
      return <WeightConverterTool />;
    case 'temperature-converter':
      return <TemperatureConverterTool />;
    case 'data-storage-converter':
      return <DataStorageConverterTool />;
    case 'color-converter':
      return <ColorConverterTool />;
    case 'number-base-converter':
      return <NumberBaseConverterTool />;
    case 'pomodoro-timer':
      return <PomodoroTimerTool />;
    case 'stopwatch':
      return <StopwatchTool />;
    case 'checklist-maker':
      return <ChecklistMakerTool />;
    case 'simple-task-planner':
      return <SimpleTaskPlannerTool />;
    case 'notes-formatter':
      return <NotesFormatterTool />;
    case 'random-number-generator':
      return <RandomNumberGeneratorTool />;
    case 'password-generator':
      return <PasswordGeneratorTool />;
    case 'json-formatter-validator':
      return <JsonFormatterValidatorTool />;
    default:
      return null;
  }
}
