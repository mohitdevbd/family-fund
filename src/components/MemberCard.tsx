import { Member } from '@/types';
import { formatCurrency } from '@/data/mockData';
import { User, Phone, Calendar, TrendingUp, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MemberCardProps {
  member: Member;
  onClick?: () => void;
}

export const MemberCard = ({ member, onClick }: MemberCardProps) => {
  const hasDue = member.totalDue > 0;

  return (
    <div 
      onClick={onClick}
      className={cn(
        "stat-card cursor-pointer group",
        hasDue && "border-l-4 border-l-warning"
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {member.name}
            </h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Phone className="w-3 h-3" />
              {member.mobile}
            </div>
          </div>
        </div>
        {hasDue && (
          <div className="flex items-center gap-1 text-warning text-sm font-medium">
            <AlertCircle className="w-4 h-4" />
            বকেয়া আছে
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
        <div>
          <p className="text-xs text-muted-foreground mb-1">মাসিক জমা</p>
          <p className="font-semibold text-foreground">{formatCurrency(member.monthlyAmount)}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">মোট জমা</p>
          <p className="font-semibold text-success">{formatCurrency(member.totalDeposit)}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">বকেয়া</p>
          <p className={cn(
            "font-semibold",
            hasDue ? "text-warning" : "text-success"
          )}>
            {formatCurrency(member.totalDue)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 mt-4 text-xs text-muted-foreground">
        <Calendar className="w-3 h-3" />
        শুরু: {new Date(member.startDate).toLocaleDateString('bn-BD')}
      </div>
    </div>
  );
};
