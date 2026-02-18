import { useEffect } from 'react';
import { useNavigate } from 'react-router';

export default function RedirectToProfileAccount() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/profile/account', { replace: true });
  }, [navigate]);

  return null;
}
