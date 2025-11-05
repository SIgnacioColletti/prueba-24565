import { cn } from '@/utils/helpers';

export default function Input({
  label,
  error,
  type = 'text',
  className = '',
  required = false,
  icon: Icon,
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="label">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400">
            <Icon className="w-5 h-5" />
          </div>
        )}
        
        <input
          type={type}
          className={cn(
            'input',
            Icon && 'pl-10',
            error && 'input-error',
            className
          )}
          {...props}
        />
      </div>
      
      {error && (
        <p className="error-message">{error}</p>
      )}
    </div>
  );
}
