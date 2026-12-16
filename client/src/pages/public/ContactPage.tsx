import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input, Label, Textarea } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/contexts/ToastContext';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  city: z.string().min(2, 'Please enter your city or court location'),
  message: z.string().min(10, 'Please share a brief message (at least 10 characters)'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactPage: React.FC = () => {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    toast(
      'Inquiry Recorded (Phase 1 UI)',
      `Thank you, ${data.name}. Backend email dispatch will be connected in Phase 2.`,
      'info'
    );
    reset();
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <Badge variant="gold">Contact Us</Badge>
        <h1 className="font-display mt-3 text-4xl font-semibold text-[#101D35]">
          Speak With the VakilFlow AI Product Team
        </h1>
        <p className="mt-2 text-sm text-[#778196]">
          Questions about chamber onboarding, Tamil Nadu court workflows, or Phase 2 rollout? Send
          us a note below.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="contact-name">Full Name</Label>
              <Input id="contact-name" placeholder="Adv. Karthikeyan Sundaram" className="mt-1" {...register('name')} />
              {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="contact-email">Email</Label>
                <Input id="contact-email" type="email" placeholder="advocate@chamber.in" className="mt-1" {...register('email')} />
                {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
              </div>
              <div>
                <Label htmlFor="contact-city">City / Court</Label>
                <Input id="contact-city" placeholder="Coimbatore, Tamil Nadu" className="mt-1" {...register('city')} />
                {errors.city && <p className="mt-1 text-xs text-rose-600">{errors.city.message}</p>}
              </div>
            </div>
            <div>
              <Label htmlFor="contact-message">Message</Label>
              <Textarea id="contact-message" rows={4} placeholder="Tell us about your chamber size and practice areas..." className="mt-1" {...register('message')} />
              {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message.message}</p>}
            </div>
            <Button type="submit">Send Message (UI Preview)</Button>
          </form>
        </Card>

        <div className="space-y-4 lg:col-span-5">
          <Card className="p-5 flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 text-[#C6A56C]" />
            <div>
              <p className="text-xs font-semibold text-[#101D35]">Primary Market Focus</p>
              <p className="mt-1 text-xs text-[#778196]">Chennai &amp; Coimbatore, Tamil Nadu, India</p>
            </div>
          </Card>
          <Card className="p-5 flex items-start gap-3">
            <Mail className="mt-0.5 h-4 w-4 text-[#C6A56C]" />
            <div>
              <p className="text-xs font-semibold text-[#101D35]">Email</p>
              <p className="mt-1 text-xs text-[#778196]">hello@vakilflow.example.in</p>
            </div>
          </Card>
          <Card className="p-5 flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 text-[#C6A56C]" />
            <div>
              <p className="text-xs font-semibold text-[#101D35]">Office Hours</p>
              <p className="mt-1 text-xs text-[#778196]">Monday – Saturday, 9:30 AM to 6:30 PM IST</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
