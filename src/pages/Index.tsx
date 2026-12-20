import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Login from './Login';

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if already logged in
    const role = localStorage.getItem('portfolio-sample:'+'userRole');
    if (role === 'admin') {
      navigate('/admin');
    } else if (role === 'member') {
      navigate('/member');
    }
  }, [navigate]);

  return <Login />;
};

export default Index;
