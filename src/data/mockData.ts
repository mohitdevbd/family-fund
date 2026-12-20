import { Member, Payment } from '@/types';

export const mockMembers: Member[] = [
  {
    id: '1',
    name: 'Sample Member 1',
    mobile: '01000005678',
    monthlyAmount: 1000,
    startDate: '2024-01-01',
    totalDeposit: 11000,
    totalDue: 1000,
    isActive: true,
  },
  {
    id: '2',
    name: 'Sample Member 2',
    mobile: '01000005678',
    monthlyAmount: 1500,
    startDate: '2024-02-01',
    totalDeposit: 15000,
    totalDue: 0,
    isActive: true,
  },
  {
    id: '3',
    name: 'Sample Member 3',
    mobile: '01000005678',
    monthlyAmount: 2000,
    startDate: '2024-01-15',
    totalDeposit: 20000,
    totalDue: 2000,
    isActive: true,
  },
  {
    id: '4',
    name: 'Sample Member 4',
    mobile: '01000005678',
    monthlyAmount: 1000,
    startDate: '2024-03-01',
    totalDeposit: 9000,
    totalDue: 0,
    isActive: true,
  },
  {
    id: '5',
    name: 'Sample Member 5',
    mobile: '01000005678',
    monthlyAmount: 1500,
    startDate: '2024-01-01',
    totalDeposit: 16500,
    totalDue: 1500,
    isActive: true,
  },
];

export const mockPayments: Payment[] = [
  { id: '1', memberId: '1', amount: 1000, month: 'জানুয়ারি', year: 2024, paidDate: '2024-01-05', status: 'paid' },
  { id: '2', memberId: '1', amount: 1000, month: 'ফেব্রুয়ারি', year: 2024, paidDate: '2024-02-03', status: 'paid' },
  { id: '3', memberId: '1', amount: 1000, month: 'মার্চ', year: 2024, paidDate: '2024-03-07', status: 'paid' },
  { id: '4', memberId: '1', amount: 1000, month: 'এপ্রিল', year: 2024, paidDate: '2024-04-02', status: 'paid' },
  { id: '5', memberId: '1', amount: 1000, month: 'মে', year: 2024, paidDate: '2024-05-05', status: 'paid' },
  { id: '6', memberId: '1', amount: 1000, month: 'জুন', year: 2024, paidDate: '2024-06-04', status: 'paid' },
  { id: '7', memberId: '1', amount: 1000, month: 'জুলাই', year: 2024, paidDate: '2024-07-03', status: 'paid' },
  { id: '8', memberId: '1', amount: 1000, month: 'আগস্ট', year: 2024, paidDate: '2024-08-06', status: 'paid' },
  { id: '9', memberId: '1', amount: 1000, month: 'সেপ্টেম্বর', year: 2024, paidDate: '2024-09-04', status: 'paid' },
  { id: '10', memberId: '1', amount: 1000, month: 'অক্টোবর', year: 2024, paidDate: '2024-10-05', status: 'paid' },
  { id: '11', memberId: '1', amount: 1000, month: 'নভেম্বর', year: 2024, paidDate: '2024-11-03', status: 'paid' },
  { id: '12', memberId: '1', amount: 1000, month: 'ডিসেম্বর', year: 2024, paidDate: '', status: 'pending' },
];

export const getBengaliMonth = (monthIndex: number): string => {
  const months = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];
  return months[monthIndex];
};

export const formatCurrency = (amount: number): string => {
  return `৳${amount.toLocaleString('bn-BD')}`;
};
