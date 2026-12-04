import { lazy, Suspense, type ComponentType } from 'react';

function lazyTool<T extends Record<string, ComponentType>>(
  loader: () => Promise<T>,
  exportName: keyof T
) {
  return lazy(async () => {
    const mod = await loader();
    return { default: mod[exportName] };
  });
}

const loadTextWritingTools = () => import('./TextWritingTools');
const loadWebInternetTools = () => import('./WebInternetTools');
const loadEverydayCalculators = () => import('./EverydayCalculatorTools');
const loadFileProductivityTools = () => import('./FileProductivityTools');
const loadNewTextTools = () => import('./NewTextTools');
const loadNewFinanceTools = () => import('./NewCalculatorFinanceTools');
const loadNewConversionTools = () => import('./NewDateTimeConversionTools');
const loadNewProductivityTools = () => import('./NewProductivityWebTools');

const WordCounterTool = lazyTool(loadTextWritingTools, 'WordCounterTool');
const CaseConverterTool = lazyTool(loadTextWritingTools, 'CaseConverterTool');
const TextCleanerTool = lazyTool(loadTextWritingTools, 'TextCleanerTool');
const DuplicateLineRemoverTool = lazyTool(loadTextWritingTools, 'DuplicateLineRemoverTool');
const CharacterCounterTool = lazyTool(loadTextWritingTools, 'CharacterCounterTool');
const TextDiffCheckerTool = lazyTool(loadTextWritingTools, 'TextDiffCheckerTool');
const LineCounterTool = lazyTool(loadTextWritingTools, 'LineCounterTool');
const WordFrequencyCounterTool = lazyTool(loadTextWritingTools, 'WordFrequencyCounterTool');

const SlugGeneratorTool = lazyTool(loadWebInternetTools, 'SlugGeneratorTool');
const UrlEncoderDecoderTool = lazyTool(loadWebInternetTools, 'UrlEncoderDecoderTool');
const HtmlEntityConverterTool = lazyTool(loadWebInternetTools, 'HtmlEntityConverterTool');
const QrCodeGeneratorTool = lazyTool(loadWebInternetTools, 'QrCodeGeneratorTool');

const PercentageCalculatorTool = lazyTool(loadEverydayCalculators, 'PercentageCalculatorTool');
const DiscountCalculatorTool = lazyTool(loadEverydayCalculators, 'DiscountCalculatorTool');
const AgeCalculatorTool = lazyTool(loadEverydayCalculators, 'AgeCalculatorTool');
const DateDifferenceCalculatorTool = lazyTool(loadEverydayCalculators, 'DateDifferenceCalculatorTool');
const UnitConverterTool = lazyTool(loadEverydayCalculators, 'UnitConverterTool');
const TimeCalculatorTool = lazyTool(loadEverydayCalculators, 'TimeCalculatorTool');

const LoremIpsumGeneratorTool = lazyTool(loadFileProductivityTools, 'LoremIpsumGeneratorTool');
const ReadingTimeCalculatorTool = lazyTool(loadFileProductivityTools, 'ReadingTimeCalculatorTool');
const TextReverserTool = lazyTool(loadFileProductivityTools, 'TextReverserTool');
const GradientGeneratorTool = lazyTool(loadFileProductivityTools, 'GradientGeneratorTool');

const LineBreakFormatterTool = lazyTool(loadNewTextTools, 'LineBreakFormatterTool');
const ListSorterRandomizerTool = lazyTool(loadNewTextTools, 'ListSorterRandomizerTool');

const AverageCalculatorTool = lazyTool(loadNewFinanceTools, 'AverageCalculatorTool');
const RatioCalculatorTool = lazyTool(loadNewFinanceTools, 'RatioCalculatorTool');
const FractionPercentageConverterTool = lazyTool(loadNewFinanceTools, 'FractionPercentageConverterTool');
const BmiCalculatorTool = lazyTool(loadNewFinanceTools, 'BmiCalculatorTool');
const FuelTripCostCalculatorTool = lazyTool(loadNewFinanceTools, 'FuelTripCostCalculatorTool');
const TipCalculatorTool = lazyTool(loadNewFinanceTools, 'TipCalculatorTool');
const LoanEmiCalculatorTool = lazyTool(loadNewFinanceTools, 'LoanEmiCalculatorTool');
const CompoundInterestCalculatorTool = lazyTool(loadNewFinanceTools, 'CompoundInterestCalculatorTool');
const ProfitMarginCalculatorTool = lazyTool(loadNewFinanceTools, 'ProfitMarginCalculatorTool');

const AddDaysToDateTool = lazyTool(loadNewConversionTools, 'AddDaysToDateTool');
const WeekNumberCalculatorTool = lazyTool(loadNewConversionTools, 'WeekNumberCalculatorTool');
const CountdownTimerTool = lazyTool(loadNewConversionTools, 'CountdownTimerTool');
const LengthConverterTool = lazyTool(loadNewConversionTools, 'LengthConverterTool');
const WeightConverterTool = lazyTool(loadNewConversionTools, 'WeightConverterTool');
const TemperatureConverterTool = lazyTool(loadNewConversionTools, 'TemperatureConverterTool');
const DataStorageConverterTool = lazyTool(loadNewConversionTools, 'DataStorageConverterTool');
const ColorConverterTool = lazyTool(loadNewConversionTools, 'ColorConverterTool');
const NumberBaseConverterTool = lazyTool(loadNewConversionTools, 'NumberBaseConverterTool');

const PomodoroTimerTool = lazyTool(loadNewProductivityTools, 'PomodoroTimerTool');
const StopwatchTool = lazyTool(loadNewProductivityTools, 'StopwatchTool');
const ChecklistMakerTool = lazyTool(loadNewProductivityTools, 'ChecklistMakerTool');
const SimpleTaskPlannerTool = lazyTool(loadNewProductivityTools, 'SimpleTaskPlannerTool');
const NotesFormatterTool = lazyTool(loadNewProductivityTools, 'NotesFormatterTool');
const RandomNumberGeneratorTool = lazyTool(loadNewProductivityTools, 'RandomNumberGeneratorTool');
const PasswordGeneratorTool = lazyTool(loadNewProductivityTools, 'PasswordGeneratorTool');
const JsonFormatterValidatorTool = lazyTool(loadNewProductivityTools, 'JsonFormatterValidatorTool');

function ToolLoadingFallback() {
  return (
    <div className="py-12 text-center text-sm text-[#5B708B]" role="status" aria-live="polite">
      Loading tool interface...
    </div>
  );
}

function renderToolBySlug(slug: string) {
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

export function ToolRenderer({ slug }: { slug: string }) {
  const element = renderToolBySlug(slug);
  if (!element) return null;
  return <Suspense fallback={<ToolLoadingFallback />}>{element}</Suspense>;
}
