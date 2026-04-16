import { twMerge } from 'tailwind-merge';

type FormErrorProps = {
  message?: string;
  className?: string;
};

export function FormErrorMessage({
  message,
  className = 'text-left',
}: FormErrorProps) {
  return (
    <div className={twMerge('h-4', className)}>
      <div className="text-sm text-red-500">{message}</div>
    </div>
  );
}
