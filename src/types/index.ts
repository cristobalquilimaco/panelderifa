export interface User {
  id: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  name: string;
  phone: string;
  totalSpent: number;
  totalTickets: number;
  createdAt: string;
}

export interface Ticket {
  id: string;
  number: number;
  userId: string;
  raffleId: string;
  purchaseDate: string;
  status: 'active' | 'used' | 'winner';
}

export interface PaymentProof {
  id: string;
  userId: string;
  ticketCount: number;
  amount: number;
  bankAccount: string;
  referenceNumber: string;
  status: 'pending' | 'approved' | 'rejected';
  uploadedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface Raffle {
  id: string;
  title: string;
  description: string;
  prize: string;
  ticketPrice: number;
  totalTickets: number;
  soldTickets: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'cancelled';
  winnerId?: string;
  winnerTicket?: number;
}

export interface BankAccount {
  id: string;
  bank: string;
  accountType: string;
  accountNumber: string;
  accountHolder: string;
  rut: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string, name: string, phone: string) => Promise<boolean>;
  loading: boolean;
}

export interface RaffleContextType {
  currentRaffle: Raffle | null;
  tickets: Ticket[];
  paymentProofs: PaymentProof[];
  bankAccounts: BankAccount[];
  submitPaymentProof: (proof: Omit<PaymentProof, 'id' | 'uploadedAt' | 'status'>) => Promise<void>;
  verifyTickets: (email: string) => Promise<Ticket[]>;
  buyTicketsWithGame: (count: number) => void;
  loading: boolean;
}