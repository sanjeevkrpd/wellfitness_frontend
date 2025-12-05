import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider, useDispatch } from 'react-redux';
import { ConfigProvider } from 'antd';
import { store } from './redux/store';
import AppRoutes from './routes';
import { getCurrentUser, fixUserData } from './redux/slices/authSlice';
import './styles/global.css';

// Component to handle auth initialization
const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    // First try to fix any invalid user data
    dispatch(fixUserData());
    
    // Then try to get current user
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(getCurrentUser());
    }
  }, [dispatch]);

  return children;
};

const App = () => {
  return (
    <Provider store={store}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#1890ff',
            borderRadius: 8,
            colorBgContainer: '#ffffff',
          },
        }}
      >
        <Router>
          <AuthInitializer>
            <AppRoutes />
          </AuthInitializer>
        </Router>
      </ConfigProvider>
    </Provider>
  );
};

export default App;