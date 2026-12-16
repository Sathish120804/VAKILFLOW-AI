import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input, Label } from '@/components/ui/input';
import { useToast } from '@/contexts/ToastContext';

const forgotSchema = z.object({
  email: z.string().email('Enter a valid email address'),
});

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ email: string }>({ resolver: zodResolver(forgotSchema) });

  const onSubmit = () => {
    toast(
      'Reset Link Simulated (UI-Only)',
      'Proceeding to the Reset Password screen for Phase 1 preview.',
      'info'
    );
    navigate('/reset-password');
  };

  return (
    <Card className="p-6 sm:p-8">
      <h1 className="font-display text-2xl font-semibold text-[#101D35]">Forgot Password</h1>
      <p className="mt-1 text-xs text-[#778196]">
        UI-only preview: enter your email to test the password reset screen.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
        <div>
          <Label htmlFor="fp-email">Registered Email</Label>
          <Input id="fp-email" type="email" placeholder="advocate@chamber.in" className="mt-1" {...register('email')} />
          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
        </div>
        <Button type="submit" className="w-full">
          Continue to Reset UI
        </Button>
      </form>
      <p className="mt-4 text-center text-xs text-[#778196]">
        Remembered your password?{' '}
        <Link to="/login" className="font-semibold text-[#101D35] hover:underline">
          Back to login
        </Link>
      </p>
    </Card>
  );
};

const resetSchema = z
  .object({
    password: z.string().min(6, 'Minimum 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords must match',
    path: ['confirmPassword'],
  });

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ password: string; confirmPassword: string }>({
    resolver: zodResolver(resetSchema),
  });

  const onSubmit = () => {
    toast('Password Reset (UI-Only)', 'You can now sign in to the workspace.', 'success');
    navigate('/login');
  };

  return (
    <Card className="p-6 sm:p-8">
      <h1 className="font-display text-2xl font-semibold text-[#101D35]">Reset Password</h1>
      <p className="mt-1 text-xs text-[#778196]">
        UI-only password reset form (Phase 2 will connect to token verification).
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
        <div>
          <Label htmlFor="rp-pass">New Password</Label>
          <Input id="rp-pass" type="password" className="mt-1" {...register('password')} />
          {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>}
        </div>
        <div>
          <Label htmlFor="rp-confirm">Confirm New Password</Label>
          <Input id="rp-confirm" type="password" className="mt-1" {...register('confirmPassword')} />
          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword.message}</p>
          )}
        </div>
        <Button type="submit" className="w-full">
          Update Password (UI-Only)
        </Button>
      </form>
    </Card>
  );
};
