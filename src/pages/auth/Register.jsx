import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, Typography, Alert, Steps, Row, Col, Select, message } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../../redux/slices/authSlice';
import MainLayout from '../../layouts/MainLayout';

const { Title, Text } = Typography;
const { Step } = Steps;
const { Option } = Select;

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);
  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
    return () => {
      dispatch(clearError());
    };
  }, [isAuthenticated, navigate, dispatch]);

  // Debug: log form data changes
  useEffect(() => {
    console.log('Form data updated:', formData);
  }, [formData]);

  // Handle moving to next step
  const handleNext = () => {
    form.validateFields()
      .then((values) => {
        console.log('Step', currentStep, 'values:', values);
        
        // Store current step data
        const updatedData = { ...formData, ...values };
        setFormData(updatedData);
        
        if (currentStep < steps.length - 1) {
          setCurrentStep(currentStep + 1);
        } else {
          // Final step - submit all data
          handleSubmit(updatedData);
        }
      })
      .catch((errorInfo) => {
        console.log('Validation failed:', errorInfo);
        message.error('Please fix the form errors');
      });
  };

  // Handle moving to previous step
  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  // Submit all collected data
  const handleSubmit = (allData) => {
    // Prepare data for backend
    const registrationData = {
      name: allData.name?.trim(),
      email: allData.email?.toLowerCase().trim(),
      password: allData.password,
      age: allData.age ? parseInt(allData.age, 10) : undefined,
      weight: allData.weight ? parseFloat(allData.weight) : undefined,
      height: allData.height ? parseFloat(allData.height) : undefined,
      healthGoals: Array.isArray(allData.healthGoals) 
        ? allData.healthGoals 
        : allData.healthGoals ? [allData.healthGoals] : [],
      dietaryPreferences: Array.isArray(allData.dietaryPreferences) 
        ? allData.dietaryPreferences 
        : allData.dietaryPreferences ? [allData.dietaryPreferences] : []
    };

    console.log('Sending to backend:', registrationData);

    // Validate required fields
    if (!registrationData.name || !registrationData.email || !registrationData.password) {
      message.error('Please fill all required fields');
      setCurrentStep(0); // Go back to first step
      return;
    }

    // Call the register API
    dispatch(registerUser(registrationData))
      .unwrap()
      .then(() => {
        message.success('Registration successful!');
        navigate('/dashboard');
      })
      .catch((error) => {
        console.error('Registration failed:', error);
        // Error is already handled by the slice
      });
  };

  const steps = [
    {
      title: 'Account Details',
      content: (
        <>
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: 'Please enter your name' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="John Doe" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Please enter a valid email' }
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="john@example.com" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: 'Please enter password' },
              { min: 6, message: 'Password must be at least 6 characters' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="At least 6 characters"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords do not match'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Confirm your password"
            />
          </Form.Item>
        </>
      ),
    },
    {
      title: 'Health Profile',
      content: (
        <>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="age"
                label="Age"
                rules={[{ required: true, message: 'Please enter your age' }]}
              >
                <Input 
                  type="number" 
                  min={1} 
                  max={120} 
                  placeholder="Years"
                  onChange={(e) => {
                    // Ensure numeric value
                    const value = e.target.value;
                    if (value && !isNaN(value)) {
                      form.setFieldsValue({ age: Number(value) });
                    }
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="weight"
                label="Weight (kg)"
                rules={[{ required: true, message: 'Please enter your weight' }]}
              >
                <Input 
                  type="number" 
                  min={1} 
                  max={300} 
                  placeholder="kg"
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value && !isNaN(value)) {
                      form.setFieldsValue({ weight: Number(value) });
                    }
                  }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="height"
            label="Height (cm)"
            rules={[{ required: true, message: 'Please enter your height' }]}
          >
            <Input 
              type="number" 
              min={50} 
              max={250} 
              placeholder="cm"
              onChange={(e) => {
                const value = e.target.value;
                if (value && !isNaN(value)) {
                  form.setFieldsValue({ height: Number(value) });
                }
              }}
            />
          </Form.Item>

          <Form.Item
            name="healthGoals"
            label="Health Goals"
            rules={[{ required: true, message: 'Please select at least one goal' }]}
          >
            <Select
              mode="multiple"
              placeholder="Select your health goals"
              allowClear
            >
              <Option value="weight-loss">Weight Loss</Option>
              <Option value="muscle-gain">Muscle Gain</Option>
              <Option value="better-nutrition">Better Nutrition</Option>
              <Option value="disease-management">Disease Management</Option>
              <Option value="healthy-aging">Healthy Aging</Option>
              <Option value="sports-performance">Sports Performance</Option>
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
              <Option value="vegetarian">Vegetarian</Option>
              <Option value="vegan">Vegan</Option>
              <Option value="gluten-free">Gluten Free</Option>
              <Option value="dairy-free">Dairy Free</Option>
              <Option value="keto">Keto</Option>
              <Option value="paleo">Paleo</Option>
              <Option value="mediterranean">Mediterranean</Option>
            </Select>
          </Form.Item>
        </>
      ),
    },
  ];

  // Set initial values when step changes
  useEffect(() => {
    form.setFieldsValue(formData);
  }, [currentStep, form, formData]);

  return (
    <MainLayout>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: 'calc(100vh - 200px)',
        padding: '20px 0'
      }}>
        <Card style={{ width: '100%', maxWidth: 600, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Title level={3}>Create Your Wellness Account</Title>
            <Text type="secondary">Start your health journey with us</Text>
          </div>

          <Steps current={currentStep} style={{ marginBottom: 32 }}>
            {steps.map((step) => (
              <Step key={step.title} title={step.title} />
            ))}
          </Steps>

          {error && (
            <Alert
              message="Registration Failed"
              description={error}
              type="error"
              showIcon
              style={{ marginBottom: 24 }}
            />
          )}

          <Form
            form={form}
            name="register"
            layout="vertical"
            size="large"
            initialValues={{
              healthGoals: [],
              dietaryPreferences: [],
            }}
          >
            {steps[currentStep].content}

            <Form.Item style={{ marginTop: 32 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {currentStep > 0 && (
                  <Button onClick={handlePrev} disabled={isLoading}>
                    Previous
                  </Button>
                )}
                
                <Button
                  type="primary"
                  onClick={handleNext}
                  loading={isLoading && currentStep === steps.length - 1}
                  style={{ width: currentStep === 0 ? '100%' : 'auto' }}
                >
                  {currentStep < steps.length - 1 ? 'Next' : (isLoading ? 'Creating Account...' : 'Create Account')}
                </Button>
              </div>
            </Form.Item>
          </Form>

          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <Text type="secondary">Already have an account? </Text>
            <Link to="/login">
              <Button type="link" style={{ padding: 0 }}>
                Login here
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Register;