import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Receipt, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { Member } from '@/types';
import { formatCurrency, getBengaliMonth } from '@/data/mockData';

interface RecordPaymentDialogProps {
  members: Member[];
  onRecord: (payment: { memberId: string; amount: number; month: string; year: number }) => void;
}

const currentYear = new Date().getFullYear();
const years = [currentYear - 1, currentYear, currentYear + 1];
const months = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
];

export const RecordPaymentDialog = ({ members, onRecord }: RecordPaymentDialogProps) => {
  const [open, setOpen] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(getBengaliMonth(new Date().getMonth()));
  const [selectedYear, setSelectedYear] = useState(String(currentYear));

  const selectedMember = members.find(m => m.id === selectedMemberId);

  const handleMemberSelect = (memberId: string) => {
    setSelectedMemberId(memberId);
    const member = members.find(m => m.id === memberId);
    if (member) {
      setAmount(String(member.monthlyAmount));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedMemberId || !amount || !selectedMonth || !selectedYear) {
      toast.error('সব তথ্য পূরণ করুন');
      return;
    }

    onRecord({
      memberId: selectedMemberId,
      amount: Number(amount),
      month: selectedMonth,
      year: Number(selectedYear),
    });

    // Reset form
    setSelectedMemberId('');
    setAmount('');
    setSelectedMonth(getBengaliMonth(new Date().getMonth()));
    setSelectedYear(String(currentYear));
    setOpen(false);
    
    const member = members.find(m => m.id === selectedMemberId);
    toast.success(`${member?.name} এর ${selectedMonth} ${selectedYear} মাসের পেমেন্ট রেকর্ড হয়েছে`);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="success" className="gap-2">
          <Receipt className="w-4 h-4" />
          পেমেন্ট রেকর্ড
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl flex items-center gap-2">
            <Receipt className="w-5 h-5 text-primary" />
            পেমেন্ট রেকর্ড করুন
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Member Selection */}
          <div className="space-y-2">
            <Label>সদস্য নির্বাচন করুন</Label>
            <Select value={selectedMemberId} onValueChange={handleMemberSelect}>
              <SelectTrigger>
                <SelectValue placeholder="সদস্য খুঁজুন..." />
              </SelectTrigger>
              <SelectContent>
                {members.map(member => (
                  <SelectItem key={member.id} value={member.id}>
                    <div className="flex items-center justify-between w-full gap-4">
                      <span>{member.name}</span>
                      <span className="text-muted-foreground text-xs">{member.mobile}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Selected Member Info */}
          {selectedMember && (
            <div className="p-3 bg-muted rounded-lg text-sm space-y-1">
              <div className="flex justify-between">
                <span className="text-muted-foreground">মাসিক জমা:</span>
                <span className="font-medium">{formatCurrency(selectedMember.monthlyAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">বর্তমান বকেয়া:</span>
                <span className={selectedMember.totalDue > 0 ? "font-medium text-warning" : "font-medium text-success"}>
                  {formatCurrency(selectedMember.totalDue)}
                </span>
              </div>
            </div>
          )}

          {/* Month & Year */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>মাস</Label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {months.map(month => (
                    <SelectItem key={month} value={month}>
                      {month}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>সাল</Label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {years.map(year => (
                    <SelectItem key={year} value={String(year)}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="payment-amount">পরিমাণ (৳)</Label>
            <Input
              id="payment-amount"
              type="number"
              placeholder="1000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-lg font-medium"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => setOpen(false)}>
              বাতিল
            </Button>
            <Button type="submit" variant="gradient" className="flex-1">
              রেকর্ড করুন
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
