import { cn } from '@/utils/helpers';

export default function Select({
  label,
  error,
  options = [],
  className = '',
  required = false,
  placeholder = 'Seleccionar...',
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
      
      <select
        className={cn(
          'input',
          error && 'input-error',
          className
        )}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option, index) => (
          <option 
            key={option.value || index} 
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
      
      {error && (
        <p className="error-message">{error}</p>
      )}
    </div>
  );
}
