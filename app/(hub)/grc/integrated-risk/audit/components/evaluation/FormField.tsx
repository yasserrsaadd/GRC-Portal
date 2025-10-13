import type React from 'react';

type FormFieldProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
};

export default function FormField({ label, children, className = 'flex flex-col gap-1' }: FormFieldProps) {
  return (
    <div className={`${className} w-full`}>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {children}
    </div>
  );
}
