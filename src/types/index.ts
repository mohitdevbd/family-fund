export interface Member {
  id: string;
  name: string;
  mobile: string;
  monthlyAmount: number;
  startDate: string;
  totalDeposit: number;
  totalDue: number;
  isActive: boolean;
}

export interface Payment {
  id: string;
  memberId: string;
  amount: number;
  month: string;
  year: number;
  paidDate: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface User {
  id: string;
  mobile: string;
  role: 'admin' | 'member';
  memberId?: string;
}
