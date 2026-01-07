
import { FeeInfo, ApplicationStep } from './types';

export const TOTAL_SLOTS = 250;

export const FEES: FeeInfo[] = [
  {
    label: "Application Form",
    amount: "300",
    currency: "GHS",
    note: "Non-refundable. Initiates processing."
  },
  {
    label: "Medical Processing",
    amount: "400",
    currency: "USD",
    note: "Covers required health certifications."
  },
  {
    label: "Visa Processing",
    amount: "5,000",
    currency: "USD",
    note: "Payable ONLY after visa approval."
  }
];

export const STEPS: ApplicationStep[] = [
  {
    id: 1,
    title: "Secure Entry",
    description: "Pay the GHS 300 application fee to lock in your slot from the remaining 250.",
    icon: "fa-lock"
  },
  {
    id: 2,
    title: "Medical Check",
    description: "Complete your medical screening ($400) via our certified partners.",
    icon: "fa-file-medical"
  },
  {
    id: 3,
    title: "Document Prep",
    description: "Our experts handle 100% of the visa submission work for you.",
    icon: "fa-passport"
  },
  {
    id: 4,
    title: "Pay on Approval",
    description: "Pay the final processing fee ($5,000) only when your visa is ready.",
    icon: "fa-check-circle"
  }
];
