import { cn } from '@/utils/helpers';

export default function Button({ 
  children, 
  variant = 'primary',
  size = 'md',
  onClick, 
  disabled = false,
  type = 'button',
  className = '',
  loading = false,
  icon: Icon,
  ...props
}) {
  const baseClass = 'btn';
  
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    danger: 'btn-danger',
    success: 'btn-success',
  };

  const sizes = {
    sm: 'btn-sm',
    md: '',
    lg: 'btn-lg',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        baseClass,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && (
        <div className="spinner w-4 h-4"></div>
      )}
      {!loading && Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}
