const navigate = useNavigate();
  const { logout } = useAuth();

  
  const out = useCallback(async () => {
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (err) {
      console.log(err.message);
    }
  }, [logout, navigate]);