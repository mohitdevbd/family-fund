import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Phone, ArrowRight, Shield, Landmark } from 'lucide-react';
import { toast } from 'sonner';

const Login = () => {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mobile.length !== 11) {
      toast.error('সঠিক মোবাইল নম্বর দিন');
      return;
    }

    setIsLoading(true);

    // Simulate login - in real app, this would verify against database
    setTimeout(() => {
      // Admin check (sample: admin mobile)
      if (mobile === '01000000000') {
        localStorage.setItem('portfolio-sample:'+'userRole', 'admin');
        localStorage.setItem('portfolio-sample:'+'userMobile', mobile);
        toast.success('এডমিন হিসেবে লগইন সফল');
        navigate('/admin');
      } else {
        // Member login
        localStorage.setItem('portfolio-sample:'+'userRole', 'member');
        localStorage.setItem('portfolio-sample:'+'userMobile', mobile);
        toast.success('লগইন সফল');
        navigate('/member');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 px-4">
        <div className="max-w-md mx-auto text-center animate-fade-in">
          <div className="w-20 h-20 bg-primary-foreground/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
            <Landmark className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold mb-2">পারিবারিক ব্যাংক</h1>
          <p className="text-primary-foreground/80">
            পরিবারের সঞ্চয় ব্যবস্থাপনা
          </p>
        </div>
      </div>

      {/* Login Form */}
      <div className="flex-1 -mt-8 px-4 pb-8">
        <div className="max-w-md mx-auto">
          <div className="glass-card p-6 shadow-elevated animate-slide-up">
            <h2 className="text-xl font-semibold text-center mb-6">লগইন করুন</h2>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mobile">মোবাইল নম্বর</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="mobile"
                    type="tel"
                    placeholder="01XXXXXXXXX"
                    className="pl-10 h-12 text-lg"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 11))}
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                variant="gradient" 
                className="w-full h-12 text-base gap-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  'লগইন হচ্ছে...'
                ) : (
                  <>
                    লগইন <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Shield className="w-4 h-4" />
                নমুনা অ্যাকাউন্ট
              </div>
              <p className="text-xs text-muted-foreground">
                <strong>এডমিন:</strong> 01000000000<br/>
                <strong>মেম্বার:</strong> 01000005678
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-muted py-8 px-4">
        <div className="max-w-md mx-auto grid grid-cols-3 gap-4 text-center">
          <div className="animate-fade-in" style={{ animationDelay: '100ms' }}>
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <p className="text-xs text-muted-foreground">নিরাপদ লেনদেন</p>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <p className="text-xs text-muted-foreground">সহজ লগইন</p>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Landmark className="w-6 h-6 text-primary" />
            </div>
            <p className="text-xs text-muted-foreground">সঞ্চয় ট্র্যাকিং</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
