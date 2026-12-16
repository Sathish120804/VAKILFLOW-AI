import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input, Label } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginDemo } = useApp();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'karthikeyan@sundaramchambers.example.in',
      password: 'password123',
    },
  });

  const onSubmit = (values: LoginValues) => {
    loginDemo(values.email);
    toast('Signed in (UI-Only Demo)', 'Entering Sundaram & Associates workspace.', 'info');
    navigate('/app');
  };

  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold text-[#101D35]">
          Sign in to VakilFlow AI
        </h1>
        <p className="mt-1 text-xs text-[#778196]">
          Phase 1 UI-only sign in — no live backend verification is performed.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="login-email">Email Address</Label>
          <Input id="login-email" type="email" className="mt-1" {...register('email')} />
          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Password</Label>
            <Link to="/forgot-password" className="text-xs text-[#101D35] hover:underline">
              Forgot password?
            </Link>
          </div>
          <Input id="login-password" type="password" className="mt-1" {...register('password')} />
          {errors.password && (
            <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full">
          Sign In to Workspace
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-[#778196]">
        New to VakilFlow AI?{' '}
        <Link to="/register" className="font-semibold text-[#101D35] hover:underline">
          Create advocate account
        </Link>
      </p>
    </Card>
  );
};
