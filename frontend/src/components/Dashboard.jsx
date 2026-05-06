
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove token from localStorage
    localStorage.removeItem('token');
    
    alert('Logged out successfully!');
    navigate('/login');   // Redirect to login page
  };

  return (
    <div style={{
      textAlign: 'center',
      marginTop: '100px',
      fontFamily: 'Segoe UI'
    }}>
      <h1>Welcome to Dashboard 🎉</h1>
      <p>You are successfully logged in!</p>
      
      <button 
        onClick={handleLogout}
        style={{
          marginTop: '30px',
          padding: '12px 30px',
          fontSize: '16px',
          backgroundColor: '#e74c3c',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;