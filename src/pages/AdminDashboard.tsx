import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '@/components/StatCard';
import { MemberCard } from '@/components/MemberCard';
import { AddMemberDialog } from '@/components/AddMemberDialog';
import { RecordPaymentDialog } from '@/components/RecordPaymentDialog';
import { mockMembers, formatCurrency } from '@/data/mockData';
import { Member, Payment } from '@/types';
import { Users, Wallet, AlertCircle, LogOut, Landmark, Bell, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [members, setMembers] = useState<Member[]>(mockMembers);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const role = localStorage.getItem('portfolio-sample:'+'userRole');
    if (role !== 'admin') {
      navigate('/');
    }
  }, [navigate]);

  const totalDeposit = members.reduce((sum, m) => sum + m.totalDeposit, 0);
  const totalDue = members.reduce((sum, m) => sum + m.totalDue, 0);
  const membersWithDue = members.filter(m => m.totalDue > 0);

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.mobile.includes(searchQuery)
  );

  const handleAddMember = (newMember: { name: string; mobile: string; monthlyAmount: number }) => {
    const member: Member = {
      id: String(members.length + 1),
      ...newMember,
      startDate: new Date().toISOString().split('T')[0],
      totalDeposit: 0,
      totalDue: newMember.monthlyAmount,
      isActive: true,
    };
    setMembers([...members, member]);
  };

  const handleLogout = () => {
    localStorage.removeItem('portfolio-sample:'+'userRole');
    localStorage.removeItem('portfolio-sample:'+'userMobile');
    toast.success('লগআউট সফল');
    navigate('/');
  };

  const handleSendNotification = () => {
    if (membersWithDue.length === 0) {
      toast.info('কোন বকেয়া সদস্য নেই');
      return;
    }
    toast.success(`${membersWithDue.length} জন সদস্যকে নোটিফিকেশন পাঠানো হয়েছে`);
  };

  const handleRecordPayment = (payment: { memberId: string; amount: number; month: string; year: number }) => {
    setMembers(prevMembers => 
      prevMembers.map(member => {
        if (member.id === payment.memberId) {
          const newTotalDeposit = member.totalDeposit + payment.amount;
          const newTotalDue = Math.max(0, member.totalDue - payment.amount);
          return {
            ...member,
            totalDeposit: newTotalDeposit,
            totalDue: newTotalDue,
          };
        }
        return member;
      })
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
                <Landmark className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-lg">পারিবারিক ব্যাংক</h1>
                <p className="text-xs text-primary-foreground/70">এডমিন প্যানেল</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-primary-foreground hover:bg-primary-foreground/10"
              onClick={handleLogout}
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            title="মোট সদস্য"
            value={members.length}
            icon={Users}
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="মোট জমা"
            value={formatCurrency(totalDeposit)}
            icon={Wallet}
            iconClassName="bg-success/10"
          />
          <StatCard
            title="মোট বকেয়া"
            value={formatCurrency(totalDue)}
            icon={AlertCircle}
            iconClassName="bg-warning/10"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="সদস্য খুঁজুন..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <RecordPaymentDialog members={members} onRecord={handleRecordPayment} />
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleSendNotification}
            >
              <Bell className="w-4 h-4" />
              বকেয়া নোটিফিকেশন ({membersWithDue.length})
            </Button>
            <AddMemberDialog onAdd={handleAddMember} />
          </div>
        </div>

        {/* Members List */}
        <div>
          <h2 className="text-lg font-semibold mb-4">সদস্য তালিকা</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMembers.map((member, index) => (
              <div key={member.id} style={{ animationDelay: `${index * 50}ms` }} className="animate-fade-in">
                <MemberCard 
                  member={member}
                  onClick={() => toast.info(`${member.name} এর বিস্তারিত দেখুন`)}
                />
              </div>
            ))}
          </div>
          {filteredMembers.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              কোন সদস্য পাওয়া যায়নি
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
