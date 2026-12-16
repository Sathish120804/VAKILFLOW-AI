import * as React from 'react';
import { cn } from '@/utils/cn';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex h-9 w-full rounded-lg border border-[#E7E8EC] bg-white px-3 py-1.5 text-sm text-[#202A39] placeholder:text-[#778196] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101D35]/20 focus-visible:border-[#101D35] disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-[84px] w-full rounded-lg border border-[#E7E8EC] bg-white px-3 py-2 text-sm text-[#202A39] placeholder:text-[#778196] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101D35]/20 focus-visible:border-[#101D35] disabled:cursor-not-allowed disabled:opacity-50',
      className
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        'flex h-9 w-full rounded-lg border border-[#E7E8EC] bg-white px-3 py-1.5 text-sm text-[#202A39] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101D35]/20 focus-visible:border-[#101D35] disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = 'Select';

export const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn('text-xs font-medium text-[#202A39] leading-none', className)}
      {...props}
    />
  )
);
Label.displayName = 'Label';
