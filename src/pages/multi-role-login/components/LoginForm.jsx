import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext'; // <-- ADDED: Import the real auth hook
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const LoginForm = ({ selectedRole }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth(); // <-- ADDED: Get the real login function

  // No changes needed to your existing input handler
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors?.[name] || errors?.general) {
      setErrors(prev => ({ ...prev, [name]: '', general: '' }));
    }
  };

  // No changes needed to your existing validation logic
  const validateForm = () => {
    const newErrors = {};
    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  // --- THIS IS THE MAIN UPDATE ---
  // The handleSubmit function is now async and calls the backend.
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsLoading(true);
    setErrors({}); // Clear previous errors
    
    try {
      // This function now calls your backend API.
      // The AuthContext handles storing the token and redirecting on success.
      await login(formData.email, formData.password);
    } catch (error) {
      // If the backend returns an error (like 401 Unauthorized), we catch it here.
      setErrors({ general: 'Invalid credentials. Please check your email and password.' });
      setIsLoading(false);
    }
  };
  // --- END OF MAIN UPDATE ---

  // No changes needed to this helper function
  const getRoleSpecificContent = () => {
    const content = {
      student: { title: 'Student Portal', subtitle: 'Access your attendance records', placeholder: 'student@college.edu' },
      faculty: { title: 'Faculty Portal', subtitle: 'Manage classes and attendance', placeholder: 'faculty@college.edu' },
      admin: { title: 'Admin Portal', subtitle: 'System administration', placeholder: 'admin@college.edu' }
    };
    return content?.[selectedRole] || content.student;
  };

  const roleContent = getRoleSpecificContent();

  // Your entire UI and form structure remains exactly the same.
  return (
    <div className="w-full max-w-md mx-auto animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">{roleContent?.title}</h2>
        <p className="text-muted-foreground">{roleContent?.subtitle}</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {errors?.general && (
          <div className="p-3 bg-error/10 border border-error/20 rounded-md flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} className="text-error" />
            <p className="text-sm text-error">{errors?.general}</p>
          </div>
        )}

        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder={roleContent?.placeholder}
          value={formData?.email}
          onChange={handleInputChange}
          error={errors?.email}
          required
          disabled={isLoading}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData?.password}
          onChange={handleInputChange}
          error={errors?.password}
          required
          disabled={isLoading}
        />

        <div className="flex items-center justify-between">
          <Checkbox
            label="Remember me"
            name="rememberMe"
            checked={formData?.rememberMe}
            onChange={handleInputChange}
            disabled={isLoading}
          />
          <Button variant="link" size="sm" type="button" disabled={isLoading}>
            Forgot password?
          </Button>
        </div>

        <Button
          type="submit"
          fullWidth
          loading={isLoading}
          disabled={!selectedRole || isLoading}
          iconName="LogIn"
          iconPosition="left"
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <div className="mt-6 p-4 bg-muted rounded-lg">
        <h4 className="text-sm font-medium text-foreground mb-2">Test Credentials:</h4>
        <div className="space-y-1 text-xs text-muted-foreground">
          <p><strong>Student:</strong> student@college.edu / student123</p>
          <p><strong>Faculty:</strong> faculty@college.edu / faculty123</p>
          <p><strong>Admin:</strong> admin@college.edu / admin123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;