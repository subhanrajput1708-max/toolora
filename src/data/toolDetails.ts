import { TEXT_TOOLS_DETAILS } from './toolDetails/textToolsDetails';
import { CALCULATOR_FINANCE_DETAILS } from './toolDetails/calculatorFinanceDetails';
import { DATE_TIME_CONVERSION_DETAILS } from './toolDetails/dateTimeConversionDetails';
import { PRODUCTIVITY_WEB_DETAILS } from './toolDetails/productivityWebDetails';

export interface ToolExample {
  label: string;
  input: string;
  output: string;
}

export interface ToolFieldGuide {
  field?: string;
  output?: string;
  explanation: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDetailContent {
  introduction: string;
  howItWorks: string;
  formula?: string;
  inputsGuide: Array<{ field: string; explanation: string }>;
  outputsGuide: Array<{ output: string; explanation: string }>;
  examples: ToolExample[];
  features: string[];
  limitations: string[];
  faqs: ToolFaq[];
}

export const TOOL_DETAILS: Record<string, ToolDetailContent> = {
  ...TEXT_TOOLS_DETAILS,
  ...CALCULATOR_FINANCE_DETAILS,
  ...DATE_TIME_CONVERSION_DETAILS,
  ...PRODUCTIVITY_WEB_DETAILS,
};
