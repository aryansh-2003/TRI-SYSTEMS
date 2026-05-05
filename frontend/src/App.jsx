import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await axios.get('https://tri-systems.onrender.com/api/v1/healthcheck');
        console.log('Healthcheck status:', response.data);
      } catch (error) {
        console.error('Healthcheck failed:', error);
      }
    };

    checkHealth();
  }, []);

  return (
    <>
      <Outlet />
    </>
  );
}

export default App;
