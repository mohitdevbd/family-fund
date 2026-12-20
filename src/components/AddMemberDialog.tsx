import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';

interface AddMemberDialogProps {
  onAdd: (member: { name: string; mobile: string; monthlyAmount: number }) => void;
}

export const AddMemberDialog = ({ onAdd }: AddMemberDialogProps) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [monthlyAmount, setMonthlyAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !mobile || !monthlyAmount) {
      toast.error('সব তথ্য পূরণ করুন');
      return;
    }

    if (mobile.length !== 11) {
      toast.error('সঠিক মোবাইল নম্বর দিন');
      return;
    }

    onAdd({
      name,
      mobile,
      monthlyAmount: Number(monthlyAmount),
    });

    setName('');
    setMobile('');
    setMonthlyAmount('');
    setOpen(false);
    toast.success('নতুন সদস্য যোগ হয়েছে');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="gradient" className="gap-2">
          <UserPlus className="w-4 h-4" />
          নতুন সদস্য যোগ করুন
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">নতুন সদস্য যোগ করুন</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">নাম</Label>
            <Input
              id="name"
              placeholder="সদস্যের নাম"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mobile">মোবাইল নম্বর</Label>
            <Input
              id="mobile"
              placeholder="01XXXXXXXXX"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 11))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amount">মাসিক জমার পরিমাণ (৳)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="1000"
              value={monthlyAmount}
              onChange={(e) => setMonthlyAmount(e.target.value)}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => setOpen(false)}>
              বাতিল
            </Button>
            <Button type="submit" variant="gradient" className="flex-1">
              যোগ করুন
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
