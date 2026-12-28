export interface User {
  id: string;
  email: string;
  wallet_id: string;
  wallet: string;
  balance: number;
}

export interface Balance {
  balance: number;
}

export type MoneyStatus = 'Pending' | 'Cancel' | 'Revert' | 'Success';

export interface HistoryItem {
  id: string;
  amount: number;
  action: 'deposit' | 'withdrawal' | 'payment' | 'income';
  status: MoneyStatus;
  date: string;
  card: string | null;
  wallet: string | null;
  comment: string | null;
  transact_id: string | null;
}

export interface HistoryPage {
  items: HistoryItem[];
  has_more: boolean;
}

export interface ChatMessage {
  message_id: string;
  chat_id: string;
  sender_id: string;
  text: string;
  send_date: string;
}

export interface ChatSummary {
  chat_id: string;
  user1_id: string;
  user2_id: string;
  wallet_1: string;
  wallet_2: string;
  last_message: ChatMessage | null;
}

export interface MessagePage {
  messages: ChatMessage[];
  has_more: boolean;
}

export interface ChatCandidate {
  id: string;
  wallet: string;
}
