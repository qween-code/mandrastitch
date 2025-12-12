import React from 'react';
import { InputProps } from '../types';

const Input: React.FC<InputProps> = ({ 
  label, 
  icon, 
  rightElement, 
  containerClassName = '', 
  className = '', 
  ...props 
}) => {
  return (
    <div className={`flex flex-col w-full gap-2 ${containerClassName}`}>
      <label className="text-gray-900 dark:text-gray-100 text-sm font-semibold">
        {label}
      </label>
      <div className="relative group">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
            {icon}
          </div>
        )}
        <input 
          className={`
            w-full bg-white dark:bg-[#1f2e18] border border-input-border dark:border-gray-700 
            text-gray-900 dark:text-white rounded-xl h-14 
            ${icon ? 'pl-12' : 'pl-4'} ${rightElement ? 'pr-12' : 'pr-4'}
            focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
            placeholder:text-gray-400 text-base transition-all duration-200
            ${className}
          `}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
};

export default Input;
