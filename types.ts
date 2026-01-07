
export interface FeeInfo {
  label: string;
  amount: string;
  currency: string;
  note?: string;
}

export interface ApplicationStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
