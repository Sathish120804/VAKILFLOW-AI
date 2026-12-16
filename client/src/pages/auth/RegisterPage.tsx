import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input, Label, Select } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/contexts/ToastContext';

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.string().email('Valid email is required'),
    mobile: z.string().min(10, 'Enter a valid 10-digit mobile number'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
    enrolmentNumber: z.string().optional(),
    state: z.string().min(2, 'State is required'),
    city: z.string().min(2, 'City is required'),
    acceptTerms: z.boolean().refine((v) => v === true, 'You must accept the terms'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterValues = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { updateProfile, loginDemo } = useApp();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      state: 'Tamil Nadu',
      city: 'Coimbatore',
      acceptTerms: false,
    },
  });

  const onSubmit = (values: RegisterValues) => {
    updateProfile({
      fullName: values.fullName,
      email: values.email,
      mobile: values.mobile,
      enrolmentNumber: values.enrolmentNumber || 'Pending / Optional',
      state: values.state,
      city: values.city,
    });
    loginDemo(values.email);
    toast('Account Created (UI-Only)', 'Continuing to chamber onboarding setup.', 'info');
    navigate('/onboarding');
  };

  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-5">
        <h1 className="font-display text-2xl font-semibold text-[#101D35]">
          Create Advocate Account
        </h1>
        <p className="mt-1 text-xs text-[#778196]">
          Phase 1 UI-only registration — proceeds directly to workspace onboarding.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
        <div>
          <Label htmlFor="reg-name">Full Name</Label>
          <Input id="reg-name" placeholder="Adv. Karthikeyan Sundaram" className="mt-1" {...register('fullName')} />
          {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName.message}</p>}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="reg-email">Email</Label>
            <Input id="reg-email" type="email" placeholder="name@chamber.in" className="mt-1" {...register('email')} />
            {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
          </div>
          <div>
            <Label htmlFor="reg-mobile">Mobile Number</Label>
            <Input id="reg-mobile" placeholder="+91 98422 00148" className="mt-1" {...register('mobile')} />
            {errors.mobile && <p className="mt-1 text-xs text-rose-600">{errors.mobile.message}</p>}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="reg-pass">Password</Label>
            <Input id="reg-pass" type="password" className="mt-1" {...register('password')} />
            {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>}
          </div>
          <div>
            <Label htmlFor="reg-confirm">Confirm Password</Label>
            <Input id="reg-confirm" type="password" className="mt-1" {...register('confirmPassword')} />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="reg-bar">Bar Council Enrolment Number (Optional)</Label>
          <Input id="reg-bar" placeholder="e.g. TN/2481/2016" className="mt-1" {...register('enrolmentNumber')} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="reg-state">State</Label>
            <Select id="reg-state" className="mt-1" {...register('state')}>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Puducherry">Puducherry</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Kerala">Kerala</option>
              <option value="Andhra Pradesh">Andhra Pradesh</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Delhi">Delhi</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="reg-city">City / Court Town</Label>
            <Input id="reg-city" placeholder="Coimbatore" className="mt-1" {...register('city')} />
            {errors.city && <p className="mt-1 text-xs text-rose-600">{errors.city.message}</p>}
          </div>
        </div>

        <label className="flex items-start gap-2 pt-1 text-xs text-[#4A5568] cursor-pointer">
          <input type="checkbox" className="mt-0.5 rounded border-[#E7E8EC]" {...register('acceptTerms')} />
          <span>
            I agree to the{' '}
            <Link to="/terms" className="font-medium text-[#101D35] underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="font-medium text-[#101D35] underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.acceptTerms && <p className="text-xs text-rose-600">{errors.acceptTerms.message}</p>}

        <Button type="submit" className="w-full">
          Continue to Onboarding
        </Button>
      </form>

      <p className="mt-4 text-center text-xs text-[#778196]">
        Already registered?{' '}
        <Link to="/login" className="font-semibold text-[#101D35] hover:underline">
          Sign in
        </Link>
      </p>
    </Card>
  );
};
