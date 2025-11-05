import { cn } from '@/utils/helpers';

export default function Badge({ 
  children, 
  variant = 'primary',
  className = '',
  ...props 
}) {
  const variants = {
    primary: 'badge-primary',
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    info: 'badge-info',
    gray: 'badge-gray',
  };

  return (
    <span
      className={cn(
        'badge',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
