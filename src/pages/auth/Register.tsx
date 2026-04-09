import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import api from '../../api/client';
import { motion } from 'framer-motion';

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name is too short'),
  lastName: z.string().min(2, 'Last name is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterForm = z.infer<typeof registerSchema>;

const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    setError(null);
    try {
      await api.post('/auth/register', data);
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0a0b10] relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex-center shadow-glow mb-4">
            <ShieldCheck className="text-white w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-[#ffffff80] bg-clip-text text-transparent">
            Start Your Journey
          </h1>
          <p className="text-text-muted mt-2">Get started with professional code auditing</p>
        </div>

        <div className="glass p-8 rounded-[32px] border border-[#ffffff10] shadow-lg">
          {error && (
            <div className="bg-danger/10 border border-danger/20 text-danger p-3 rounded-xl text-sm mb-6 animate-fade-in text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="input-group">
                <label>First Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                  <input
                    {...register('firstName')}
                    className="input-field pl-12"
                    placeholder="John"
                  />
                </div>
                {errors.firstName && <p className="text-danger text-xs mt-1 ml-1">{errors.firstName.message}</p>}
              </div>

              <div className="input-group">
                <label>Last Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                  <input
                    {...register('lastName')}
                    className="input-field pl-12"
                    placeholder="Doe"
                  />
                </div>
                {errors.lastName && <p className="text-danger text-xs mt-1 ml-1">{errors.lastName.message}</p>}
              </div>
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                <input
                  {...register('email')}
                  type="email"
                  className="input-field pl-12"
                  placeholder="name@company.com"
                />
              </div>
              {errors.email && <p className="text-danger text-xs mt-1 ml-1">{errors.email.message}</p>}
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                <input
                  {...register('password')}
                  type="password"
                  className="input-field pl-12"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="text-danger text-xs mt-1 ml-1">{errors.password.message}</p>}
            </div>

            <button
              disabled={isLoading}
              className="btn-primary w-full flex-center group"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-text-muted mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:text-white font-semibold transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
