import React, { useState, useEffect } from 'react';
import { 
  Row, 
  Col, 
  Card, 
  Typography, 
  Form, 
  Input, 
  Button, 
  Upload, 
  Select, 
  Tag, 
  Tabs, 
  Avatar, 
  Space, 
  Statistic,
  Progress,
  message,
  Alert,
  Modal,
  Divider
} from 'antd';
import { 
  UserOutlined, 
  MailOutlined, 
  LockOutlined,
  CalendarOutlined,
  EditOutlined,
  SaveOutlined,
  UploadOutlined,
  SafetyCertificateOutlined,
  TrophyOutlined,
  LineChartOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { 
  updateUserProfile, 
  updateHealthMetrics, 
  updateDietaryPreferences,
  updateHealthGoals,
  getUserStats,
  changePassword,
  deleteAccount,
  clearUserMessages
} from '../redux/slices/userSlice';
import MainLayout from '../layouts/MainLayout';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TabPane } = Tabs;
const { confirm } = Modal;

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { profile, stats, isLoading, error, successMessage, isUpdating } = useSelector((state) => state.user);
  const [activeTab, setActiveTab] = useState('personal');
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);

  useEffect(() => {
    if (user) {
      profileForm.setFieldsValue({
        name: user.name,
        email: user.email,
        age: user.age,
        weight: user.weight,
        height: user.height,
        healthGoals: user.healthGoals || [],
        dietaryPreferences: user.dietaryPreferences || [],
      });
      dispatch(getUserStats());
    }
  }, [user, dispatch, profileForm]);

  useEffect(() => {
    if (successMessage) {
      message.success(successMessage);
      dispatch(clearUserMessages());
    }
    if (error) {
      message.error(error);
      dispatch(clearUserMessages());
    }
  }, [successMessage, error, dispatch]);

  const handleSaveProfile = async (values) => {
    // Separate basic profile and health metrics
    const { name, email, age, weight, height, healthGoals, dietaryPreferences } = values;
    
    // Update basic profile if name or email changed
    if (name !== user.name || email !== user.email) {
      await dispatch(updateUserProfile({ name, email }));
    }
    
    // Update health metrics if changed
    if (age !== user.age || weight !== user.weight || height !== user.height) {
      await dispatch(updateHealthMetrics({ age, weight, height }));
    }
    
    // Update health goals if changed
    if (JSON.stringify(healthGoals) !== JSON.stringify(user.healthGoals)) {
      await dispatch(updateHealthGoals(healthGoals));
    }
    
    // Update dietary preferences if changed
    if (JSON.stringify(dietaryPreferences) !== JSON.stringify(user.dietaryPreferences)) {
      await dispatch(updateDietaryPreferences(dietaryPreferences));
    }
  };

  const handleChangePassword = async (values) => {
    const result = await dispatch(changePassword(values));
    if (changePassword.fulfilled.match(result)) {
      setIsPasswordModalVisible(false);
      passwordForm.resetFields();
    }
  };

  const handleDeleteAccount = () => {
    confirm({
      title: 'Are you sure you want to delete your account?',
      icon: <ExclamationCircleOutlined />,
      content: 'This action cannot be undone. All your data will be permanently deleted.',
      okText: 'Yes, Delete',
      okType: 'danger',
      cancelText: 'No',
      onOk() {
        dispatch(deleteAccount());
      },
    });
  };

  const healthGoalOptions = [
    'weight-loss',
    'muscle-gain', 
    'better-nutrition',
    'disease-management',
    'healthy-aging',
    'sports-performance'
  ];

  const dietaryPreferenceOptions = [
    'vegetarian',
    'vegan',
    'gluten-free',
    'dairy-free',
    'keto',
    'paleo',
    'mediterranean'
  ];

  const getGoalColor = (goal) => {
    const colors = {
      'weight-loss': 'magenta',
      'muscle-gain': 'blue',
      'better-nutrition': 'green',
      'disease-management': 'red',
      'healthy-aging': 'purple',
      'sports-performance': 'orange',
    };
    return colors[goal] || 'default';
  };

  const getPreferenceColor = (preference) => {
    const colors = {
      'vegetarian': 'green',
      'vegan': 'success',
      'gluten-free': 'gold',
      'dairy-free': 'cyan',
      'keto': 'purple',
      'paleo': 'volcano',
      'mediterranean': 'blue',
    };
    return colors[preference] || 'default';
  };

  const calculateBMI = () => {
    const currentUser = profile || user;
    if (currentUser?.weight && currentUser?.height) {
      const heightInMeters = currentUser.height / 100;
      return (currentUser.weight / (heightInMeters * heightInMeters)).toFixed(1);
    }
    return null;
  };

  const bmi = calculateBMI();
  const bmiCategory = bmi ? 
    bmi < 18.5 ? 'Underweight' :
    bmi < 25 ? 'Normal' :
    bmi < 30 ? 'Overweight' : 'Obese' : 'Not available';

  if (!user) {
    return (
      <MainLayout>
        <div style={{ textAlign: 'center', padding: 48 }}>
          <Alert
            message="Profile Not Found"
            description="Please login to view your profile."
            type="error"
            showIcon
          />
        </div>
      </MainLayout>
    );
  }

  const currentUser = profile || user;

  return (
    <MainLayout>
      <div className="container" style={{ padding: '24px 0' }}>
        <Title level={2}>My Profile</Title>
        <Text type="secondary">Manage your personal information and health profile</Text>

        <Tabs activeKey={activeTab} onChange={setActiveTab} style={{ marginTop: 32 }}>
          {/* Personal Information Tab */}
          <TabPane 
            tab={
              <span>
                <UserOutlined />
                Personal Information
              </span>
            } 
            key="personal"
          >
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={8}>
                <Card style={{ textAlign: 'center' }}>
                  <Avatar 
                    size={120} 
                    icon={<UserOutlined />}
                    style={{ marginBottom: 16 }}
                  />
                  <Title level={3}>{currentUser.name}</Title>
                  <Text type="secondary">{currentUser.email}</Text>
                  
                  <div style={{ marginTop: 24, textAlign: 'left' }}>
                    <div className="space-between" style={{ marginBottom: 12 }}>
                      <Text>Member Since</Text>
                      <Text strong>
                        <CalendarOutlined style={{ marginRight: 8 }} />
                        {dayjs(currentUser.createdAt).format('MMM YYYY')}
                      </Text>
                    </div>
                    <div className="space-between" style={{ marginBottom: 12 }}>
                      <Text>Account Status</Text>
                      <Tag color="success" icon={<SafetyCertificateOutlined />}>
                        Active
                      </Tag>
                    </div>
                    <div className="space-between">
                      <Text>Last Login</Text>
                      <Text type="secondary">
                        {currentUser.lastLogin ? dayjs(currentUser.lastLogin).format('MMM D, h:mm A') : 'Never'}
                      </Text>
                    </div>
                  </div>

                  <div style={{ marginTop: 24 }}>
                    <Upload
                      name="avatar"
                      action="/api/upload"
                      showUploadList={false}
                    >
                      <Button icon={<UploadOutlined />}>Change Photo</Button>
                    </Upload>
                  </div>
                </Card>

                {/* Health Stats */}
                <Card title="Health Stats" style={{ marginTop: 24 }}>
                  <Space direction="vertical" style={{ width: '100%' }}>
                    {currentUser.age && (
                      <Statistic
                        title="Age"
                        value={currentUser.age}
                        suffix="years"
                      />
                    )}
                    {currentUser.weight && (
                      <Statistic
                        title="Weight"
                        value={currentUser.weight}
                        suffix="kg"
                      />
                    )}
                    {currentUser.height && (
                      <Statistic
                        title="Height"
                        value={currentUser.height}
                        suffix="cm"
                      />
                    )}
                    {bmi && (
                      <div>
                        <div className="space-between" style={{ marginBottom: 8 }}>
                          <Text>BMI</Text>
                          <Text strong>{bmi}</Text>
                        </div>
                        <Progress
                          percent={Math.min(100, (bmi - 15) * 5)}
                          showInfo={false}
                          status={bmi < 18.5 ? 'exception' : bmi < 25 ? 'success' : 'warning'}
                        />
                        <div style={{ textAlign: 'center', marginTop: 8 }}>
                          <Tag color={
                            bmi < 18.5 ? 'warning' :
                            bmi < 25 ? 'success' :
                            bmi < 30 ? 'warning' : 'error'
                          }>
                            {bmiCategory}
                          </Tag>
                        </div>
                      </div>
                    )}
                  </Space>
                </Card>
              </Col>

              <Col xs={24} lg={16}>
                <Card 
                  title="Edit Profile"
                  extra={
                    <Button
                      type="primary"
                      icon={<SaveOutlined />}
                      onClick={() => profileForm.submit()}
                      loading={isUpdating || isLoading}
                    >
                      Save Changes
                    </Button>
                  }
                >
                  <Form
                    form={profileForm}
                    layout="vertical"
                    onFinish={handleSaveProfile}
                  >
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name="name"
                          label="Full Name"
                          rules={[{ required: true, message: 'Please enter your name' }]}
                        >
                          <Input prefix={<UserOutlined />} />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name="email"
                          label="Email"
                          rules={[
                            { required: true, message: 'Please enter your email' },
                            { type: 'email', message: 'Please enter valid email' }
                          ]}
                        >
                          <Input prefix={<MailOutlined />} />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Title level={5} style={{ marginTop: 24, marginBottom: 16 }}>
                      Health Information
                    </Title>

                    <Row gutter={16}>
                      <Col span={8}>
                        <Form.Item
                          name="age"
                          label="Age"
                          rules={[
                            { type: 'number', transform: value => Number(value), message: 'Must be a number' }
                          ]}
                        >
                          <Input type="number" min={1} max={120} />
                        </Form.Item>
                      </Col>
                      <Col span={8}>
                        <Form.Item
                          name="weight"
                          label="Weight (kg)"
                          rules={[
                            { type: 'number', transform: value => Number(value), message: 'Must be a number' }
                          ]}
                        >
                          <Input type="number" min={1} max={300} />
                        </Form.Item>
                      </Col>
                      <Col span={8}>
                        <Form.Item
                          name="height"
                          label="Height (cm)"
                          rules={[
                            { type: 'number', transform: value => Number(value), message: 'Must be a number' }
                          ]}
                        >
                          <Input type="number" min={50} max={250} />
                        </Form.Item>
                      </Col>
                    </Row>

                    <Form.Item
                      name="healthGoals"
                      label="Health Goals"
                    >
                      <Select
                        mode="multiple"
                        placeholder="Select your health goals"
                        allowClear
                      >
                        {healthGoalOptions.map(goal => (
                          <Option key={goal} value={goal}>
                            {goal.replace('-', ' ').toUpperCase()}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>

                    <Form.Item
                      name="dietaryPreferences"
                      label="Dietary Preferences"
                    >
                      <Select
                        mode="multiple"
                        placeholder="Select your dietary preferences"
                        allowClear
                      >
                        {dietaryPreferenceOptions.map(pref => (
                          <Option key={pref} value={pref}>
                            {pref.replace('-', ' ').toUpperCase()}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Form>

                  <Divider />

                  <div style={{ marginTop: 24 }}>
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Button 
                        type="default"
                        onClick={() => setIsPasswordModalVisible(true)}
                        icon={<LockOutlined />}
                      >
                        Change Password
                      </Button>
                      <Button 
                        type="default"
                        danger
                        onClick={handleDeleteAccount}
                      >
                        Delete Account
                      </Button>
                    </Space>
                  </div>
                </Card>
              </Col>
            </Row>
          </TabPane>

          {/* Statistics Tab */}
          <TabPane 
            tab={
              <span>
                <LineChartOutlined />
                Statistics
              </span>
            } 
            key="stats"
          >
            <Card>
              <Title level={4}>Your Activity Statistics</Title>
              <Paragraph type="secondary">
                Track your progress and activity on the platform
              </Paragraph>
              
              {stats && (
                <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
                  <Col xs={24} sm={12} md={8}>
                    <Card>
                      <Statistic
                        title="Total Consultations"
                        value={stats.consultationCount}
                        valueStyle={{ color: '#1890ff' }}
                      />
                    </Card>
                  </Col>
                  <Col xs={24} sm={12} md={8}>
                    <Card>
                      <Statistic
                        title="Goals Set"
                        value={stats.goalCount}
                        valueStyle={{ color: '#52c41a' }}
                      />
                    </Card>
                  </Col>
                  <Col xs={24} sm={12} md={8}>
                    <Card>
                      <Statistic
                        title="Goals Completed"
                        value={stats.completedGoals}
                        valueStyle={{ color: '#722ed1' }}
                      />
                    </Card>
                  </Col>
                  <Col xs={24} sm={12} md={8}>
                    <Card>
                      <Statistic
                        title="Content Read"
                        value={stats.contentRead}
                        valueStyle={{ color: '#fa8c16' }}
                      />
                    </Card>
                  </Col>
                  <Col xs={24} sm={12} md={8}>
                    <Card>
                      <Statistic
                        title="Current Streak"
                        value={stats.streakDays}
                        suffix="days"
                        valueStyle={{ color: '#f5222d' }}
                      />
                    </Card>
                  </Col>
                  <Col xs={24} sm={12} md={8}>
                    <Card>
                      <Statistic
                        title="Last Active"
                        value={dayjs(stats.lastActive).format('MMM D')}
                        valueStyle={{ color: '#13c2c2' }}
                      />
                    </Card>
                  </Col>
                </Row>
              )}
              
              <div style={{ marginTop: 32 }}>
                <Button 
                  type="primary" 
                  onClick={() => dispatch(getUserStats())}
                  loading={isLoading}
                >
                  Refresh Statistics
                </Button>
              </div>
            </Card>
          </TabPane>
        </Tabs>
      </div>

      {/* Change Password Modal */}
      <Modal
        title="Change Password"
        open={isPasswordModalVisible}
        onCancel={() => {
          setIsPasswordModalVisible(false);
          passwordForm.resetFields();
        }}
        footer={null}
        width={400}
      >
        <Form
          form={passwordForm}
          layout="vertical"
          onFinish={handleChangePassword}
        >
          <Form.Item
            name="currentPassword"
            label="Current Password"
            rules={[{ required: true, message: 'Please enter current password' }]}
          >
            <Input.Password prefix={<LockOutlined />} />
          </Form.Item>

          <Form.Item
            name="newPassword"
            label="New Password"
            rules={[
              { required: true, message: 'Please enter new password' },
              { min: 6, message: 'Password must be at least 6 characters' }
            ]}
          >
            <Input.Password prefix={<LockOutlined />} />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm New Password"
            dependencies={['newPassword']}
            rules={[
              { required: true, message: 'Please confirm new password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords do not match'));
                },
              }),
            ]}
          >
            <Input.Password prefix={<LockOutlined />} />
          </Form.Item>

          <div style={{ textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsPasswordModalVisible(false)}>
                Cancel
              </Button>
              <Button 
                type="primary" 
                htmlType="submit"
                loading={isUpdating}
              >
                Change Password
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>
    </MainLayout>
  );
};

export default Profile;