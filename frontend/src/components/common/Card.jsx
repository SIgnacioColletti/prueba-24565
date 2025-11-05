import { cn } from '@/utils/helpers';

export default function Card({ 
  children, 
  className = '',
  hover = false,
  onClick,
  ...props 
}) {
  return (
    <div
      className={cn(
        'card',
        hover && 'card-hover',
        className
      )}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ children, className = '' }) {
  return (
    <div className={cn('mb-4', className)}>
      {children}
    </div>
  );
};

Card.Title = function CardTitle({ children, className = '' }) {
  return (
    <h3 className={cn('text-lg font-semibold text-secondary-900', className)}>
      {children}
    </h3>
  );
};

Card.Content = function CardContent({ children, className = '' }) {
  return (
    <div className={cn('text-secondary-600', className)}>
      {children}
    </div>
  );
};

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={cn('mt-4 pt-4 border-t border-secondary-200', className)}>
      {children}
    </div>
  );
};
