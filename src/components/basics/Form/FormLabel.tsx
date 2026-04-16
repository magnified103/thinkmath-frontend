import type { PropsWithChildren } from 'react';
import { twMerge } from 'tailwind-merge';

type FormLabelProps = PropsWithChildren & {
  className?: string;
  required?: boolean;
};

export function FormLabel({
  className,
  children,
  required,
}: FormLabelProps) {
  return (
    <div className={twMerge('flex gap-1 font-semibold text-lg', className)}>
      {children}
      {required && <span className="text-red-500">*</span>}
    </div>
  );
}
