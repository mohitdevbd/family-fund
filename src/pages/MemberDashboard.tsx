import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '@/components/StatCard';
import { PaymentHistory } from '@/components/PaymentHistory';
import { mockMembers, mockPayments, formatCurrency } from '@/data/mockData';
import { Member, Payment } from '@/types';
import { Wallet, TrendingUp, AlertCircle, LogOut, Landmark, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MemberDashboard = () => {
  const navigate = useNavigate();
  const [member, setMember] = useState<Member | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    const role = localStorage.getItem('portfolio-sample:'+'userRole');
    const mobile = localStorage.getItem('portfolio-sample:'+'userMobile');
    
    if (role !== 'member') {
      navigate('/');
      return;
    }

    // Find member by mobile (sample data)
    const foundMember = mockMembers.find(m => m.mobile === mobile) || mockMembers[0];
    setMember(foundMember);
    setPayments(mockPayments.filter(p => p.memberId === foundMember.id));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('portfolio-sample:'+'userRole');
    localStorage.removeItem('portfolio-sample:'+'userMobile');
    navigate('/');
  };

  if (!member) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
                <Landmark className="w-5 h-5" />
              </div>
              <span className="font-bold">পারিবারিক ব্যাংক</span>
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

          {/* Profile Card */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-4 animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{member.name}</h1>
                <p className="text-primary-foreground/70 text-sm">{member.mobile}</p>
                <p className="text-primary-foreground/70 text-xs mt-1">
                  সদস্য হয়েছেন: {new Date(member.startDate).toLocaleDateString('bn-BD')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6 -mt-4">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            title="মাসিক জমা"
            value={formatCurrency(member.monthlyAmount)}
            icon={TrendingUp}
          />
          <StatCard
            title="মোট জমা"
            value={formatCurrency(member.totalDeposit)}
            icon={Wallet}
            iconClassName="bg-success/10"
          />
          <StatCard
            title="বকেয়া"
            value={formatCurrency(member.totalDue)}
            icon={AlertCircle}
            iconClassName={member.totalDue > 0 ? "bg-warning/10" : "bg-success/10"}
          />
        </div>

        {/* Summary Card */}
        <div className="stat-card">
          <h2 className="font-semibold mb-4">সারসংক্ষেপ</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">মোট মাস</span>
              <span className="font-medium">{payments.length} মাস</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">পরিশোধিত</span>
              <span className="font-medium text-success">
                {payments.filter(p => p.status === 'paid').length} মাস
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-muted-foreground">বকেয়া মাস</span>
              <span className="font-medium text-warning">
                {payments.filter(p => p.status !== 'paid').length} মাস
              </span>
            </div>
          </div>
        </div>

        {/* Payment History */}
        <div>
          <h2 className="text-lg font-semibold mb-4">পেমেন্ট ইতিহাস</h2>
          <PaymentHistory payments={payments} />
        </div>
      </main>
    </div>
  );
};

export default MemberDashboard;
