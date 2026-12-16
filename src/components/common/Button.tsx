import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

interface LinkButtonProps extends BaseProps {
  to: string;
  onClick?: () => void;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] border border-transparent',
  secondary:
    'bg-[var(--foreground)] text-white hover:bg-neutral-800 border border-transparent',
  outline:
    'bg-white text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--foreground)]',
  ghost:
    'bg-transparent text-[var(--foreground)] hover:bg-[var(--surface)] border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs min-h-[36px]',
  md: 'px-5 py-2.5 text-sm min-h-[42px]',
  lg: 'px-6 py-3 text-sm min-h-[46px]',
};

export function Button(props: ActionButtonProps | LinkButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
  } = props;

  const classes = `inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, to: _t, ...buttonProps } = props;

  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
