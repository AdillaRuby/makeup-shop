// src/components/Button.jsx
// Reusable Button component

const Button = ({ children, variant = 'primary', onClick, disabled = false, className = '' }) => {
  const baseClasses = 'btn';
  const variantClasses = variant === 'secondary' ? 'btn-secondary' : '';
  
  return (
    <button 
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;

