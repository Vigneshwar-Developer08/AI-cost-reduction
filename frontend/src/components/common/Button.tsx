import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: React.ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-[var(--primary)] text-[var(--on-primary)] hover:opacity-90 shadow-[0_12px_30px_rgba(79,70,229,0.24)] hover:shadow-[0_16px_36px_rgba(79,70,229,0.28)] hover:-translate-y-0.5',
  secondary:
    'bg-[var(--secondary-container)] text-[var(--on-secondary-container)] hover:bg-[var(--surface-container-high)]',
  outline:
    'border border-[var(--outline-variant)] bg-[var(--surface-container-lowest)] text-[var(--primary)] hover:bg-[var(--surface-container)]',
  ghost:
    'text-[var(--secondary)] hover:bg-[var(--surface-container)] hover:text-[var(--on-surface)]',
  danger:
    'bg-[var(--error)] text-[var(--on-error)] hover:opacity-90',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-8 py-3.5 text-base rounded-xl gap-2.5',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, icon, children, className, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center font-semibold transition-all duration-200',
          'active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : icon ? (
          <span className="flex-shrink-0">{icon}</span>
        ) : null}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
