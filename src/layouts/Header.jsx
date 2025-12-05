import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Dropdown, Space, Drawer, Grid } from 'antd';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  UserOutlined, 
  CalendarOutlined, 
  AppstoreOutlined, 
  LogoutOutlined,
  MenuOutlined,
  HomeOutlined,
  BookOutlined,
  TeamOutlined,
  HeartOutlined,
  DashboardOutlined,
  CaretDownOutlined
} from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../redux/slices/authSlice';

const { Header: AntHeader } = Layout;
const { useBreakpoint } = Grid;

const AppHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const screens = useBreakpoint();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [drawerVisible, setDrawerVisible] = useState(false);

  const isMobile = !screens.md;

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
    setDrawerVisible(false);
  };

  const userMenuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
      onClick: () => {
        navigate('/dashboard');
        setDrawerVisible(false);
      },
    },
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'My Profile',
      onClick: () => {
        navigate('/profile');
        setDrawerVisible(false);
      },
    },
    {
      key: 'consultations',
      icon: <CalendarOutlined />,
      label: 'My Consultations',
      onClick: () => {
        navigate('/consultations');
        setDrawerVisible(false);
      },
    },
    {
      key: 'goals',
      icon: <HeartOutlined />,
      label: 'My Goals',
      onClick: () => {
        navigate('/goals');
        setDrawerVisible(false);
      },
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  const menuItems = [
    {
      key: '/',
      label: <Link to="/">Home</Link>,
      icon: <HomeOutlined />,
    },
    {
      key: '/content',
      label: <Link to="/content">Nutrition Content</Link>,
      icon: <BookOutlined />,
    },
    {
      key: '/consultations',
      label: <Link to="/consultations">Book Consultation</Link>,
      icon: <CalendarOutlined />,
    },
  ];

  const selectedKey = location.pathname === '/' ? '/' : `/${location.pathname.split('/')[1]}`;

  const showDrawer = () => {
    setDrawerVisible(true);
  };

  const closeDrawer = () => {
    setDrawerVisible(false);
  };

  // Desktop View
  const DesktopHeader = () => (
    <div className="container" style={{ padding: '0 24px' }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        height: '64px'
      }}>
        {/* Logo Section */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '20px',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
            }}>
              W
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{
                fontSize: '20px',
                fontWeight: '700',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Wellness
              </span>
              <span style={{
                fontSize: '10px',
                color: '#666',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}>
                Health Platform
              </span>
            </div>
          </div>
        </Link>

        {/* Navigation Menu */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <Menu
            mode="horizontal"
            selectedKeys={[selectedKey]}
            items={menuItems}
            style={{
              border: 'none',
              background: 'transparent',
              fontSize: '16px',
              fontWeight: '500',
            }}
          />
        </div>

        {/* Auth Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {isAuthenticated ? (
            <>
              <Button 
                type="primary" 
                size="large"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  padding: '0 24px',
                  height: '40px',
                }}
                onClick={() => navigate('/consultations')}
              >
                <CalendarOutlined /> Book Now
              </Button>
              
              <Dropdown 
                menu={{ items: userMenuItems }} 
                placement="bottomRight"
                overlayStyle={{ minWidth: '200px' }}
              >
                <Space style={{ 
                  cursor: 'pointer', 
                  padding: '8px 12px',
                  borderRadius: '8px',
                  transition: 'all 0.3s',
                  '&:hover': {
                    background: '#f5f5f5',
                  }
                }}>
                  <Avatar 
                    size={36}
                    style={{ 
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: '2px solid white',
                      boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)',
                    }}
                    icon={<UserOutlined />}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: '600', fontSize: '14px' }}>
                      {user?.name || 'User'}
                    </span>
                    <span style={{ fontSize: '12px', color: '#666' }}>
                      {user?.email?.split('@')[0] || 'Member'}
                    </span>
                  </div>
                  <CaretDownOutlined style={{ color: '#666', fontSize: '12px' }} />
                </Space>
              </Dropdown>
            </>
          ) : (
            <>
              <Button 
                type="text" 
                size="large"
                style={{ fontWeight: '600', color: '#666' }}
                onClick={() => navigate('/login')}
              >
                Login
              </Button>
              <Button 
                type="primary" 
                size="large"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  padding: '0 24px',
                  height: '40px',
                }}
                onClick={() => navigate('/register')}
              >
                Get Started Free
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  // Mobile View
  const MobileHeader = () => (
    <div style={{ padding: '0 16px' }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        height: '64px'
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
              fontWeight: 'bold',
            }}>
              W
            </div>
            <span style={{
              fontSize: '18px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Wellness
            </span>
          </div>
        </Link>

        {/* Right Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {isAuthenticated && user && (
            <Avatar 
              size={36}
              style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: '2px solid white',
                boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)',
              }}
              icon={<UserOutlined />}
            />
          )}
          <Button
            type="text"
            icon={<MenuOutlined style={{ fontSize: '20px' }} />}
            onClick={showDrawer}
            style={{ padding: '4px' }}
          />
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px',
              fontWeight: 'bold',
            }}>
              W
            </div>
            <span style={{ fontWeight: '600', fontSize: '18px' }}>Wellness</span>
          </div>
        }
        placement="right"
        onClose={closeDrawer}
        open={drawerVisible}
        width={280}
        bodyStyle={{ padding: 0 }}
      >
        {isAuthenticated && user && (
          <div style={{ 
            padding: '24px 16px', 
            background: 'linear-gradient(135deg, #667eea20 0%, #764ba220 100%)',
            borderBottom: '1px solid #f0f0f0',
          }}>
            <Space direction="vertical" align="center" style={{ width: '100%' }}>
              <Avatar 
                size={64}
                style={{ 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: '3px solid white',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                }}
                icon={<UserOutlined />}
              />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: '600', fontSize: '16px' }}>{user.name}</div>
                <div style={{ fontSize: '14px', color: '#666' }}>{user.email}</div>
              </div>
            </Space>
          </div>
        )}

        <Menu
          mode="vertical"
          selectedKeys={[selectedKey]}
          items={menuItems.map(item => ({
            ...item,
            onClick: () => {
              navigate(item.key);
              closeDrawer();
            }
          }))}
          style={{ border: 'none', padding: '16px 0' }}
        />

        <div style={{ padding: '16px' }}>
          {isAuthenticated ? (
            <>
              <Button 
                type="primary" 
                block
                size="large"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  marginBottom: '12px',
                  height: '44px',
                }}
                onClick={() => {
                  navigate('/consultations');
                  closeDrawer();
                }}
              >
                <CalendarOutlined /> Book Consultation
              </Button>
              
              <Menu
                mode="vertical"
                items={userMenuItems.filter(item => item.key !== 'logout').map(item => ({
                  ...item,
                  onClick: () => {
                    item.onClick();
                    closeDrawer();
                  }
                }))}
                style={{ border: 'none' }}
              />
              
              <Button 
                type="text" 
                block
                size="large"
                danger
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                style={{ marginTop: '12px', height: '44px' }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button 
                type="text" 
                block
                size="large"
                onClick={() => {
                  navigate('/login');
                  closeDrawer();
                }}
                style={{ marginBottom: '8px', height: '44px' }}
              >
                Login
              </Button>
              <Button 
                type="primary" 
                block
                size="large"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  height: '44px',
                }}
                onClick={() => {
                  navigate('/register');
                  closeDrawer();
                }}
              >
                Get Started Free
              </Button>
            </>
          )}
        </div>
      </Drawer>
    </div>
  );

  return (
    <AntHeader style={{ 
      position: 'fixed', 
      zIndex: 1000, 
      width: '100%', 
      background: '#fff',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      padding: 0,
      height: '64px',
      lineHeight: '34px',
    }}>
      {isMobile ? <MobileHeader /> : <DesktopHeader />}
    </AntHeader>
  );
};

export default AppHeader;