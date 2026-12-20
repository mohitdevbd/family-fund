import { Payment } from '@/types';
import { formatCurrency } from '@/data/mockData';
import { CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentHistoryProps {
  payments: Payment[];
}

export const PaymentHistory = ({ payments }: PaymentHistoryProps) => {
  const getStatusIcon = (status: Payment['status']) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-warning" />;
      case 'overdue':
        return <AlertTriangle className="w-5 h-5 text-destructive" />;
    }
  };

  const getStatusText = (status: Payment['status']) => {
    switch (status) {
      case 'paid':
        return 'পরিশোধিত';
      case 'pending':
        return 'বকেয়া';
      case 'overdue':
        return 'বিলম্বিত';
    }
  };

  return (
    <div className="space-y-3">
      {payments.map((payment, index) => (
        <div 
          key={payment.id}
          className={cn(
            "flex items-center justify-between p-4 rounded-lg bg-card border border-border/50 transition-all duration-300 hover:shadow-card animate-fade-in",
          )}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-center gap-4">
            {getStatusIcon(payment.status)}
            <div>
              <p className="font-medium text-foreground">
                {payment.month} {payment.year}
              </p>
              {payment.paidDate && (
                <p className="text-sm text-muted-foreground">
                  পরিশোধ: {new Date(payment.paidDate).toLocaleDateString('bn-BD')}
                </p>
              )}
            </div>
          </div>
          <div className="text-right">
            <p className="font-semibold text-foreground">{formatCurrency(payment.amount)}</p>
            <p className={cn(
              "text-sm font-medium",
              payment.status === 'paid' && "text-success",
              payment.status === 'pending' && "text-warning",
              payment.status === 'overdue' && "text-destructive"
            )}>
              {getStatusText(payment.status)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
