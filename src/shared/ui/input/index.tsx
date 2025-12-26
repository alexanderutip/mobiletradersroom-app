import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    fullWidth?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
}

const RADIX_BASE = 36;
const ID_START_INDEX = 2;
const ID_LENGTH = 9;

export const Input = ({
    label,
    error,
    fullWidth = false,
    leftIcon,
    rightIcon,
    className = '',
    id,
    ...props
}: InputProps) => {
    const inputId = id || `input-${Math.random().toString(RADIX_BASE).substr(ID_START_INDEX, ID_LENGTH)}`;
    const widthClass = fullWidth ? 'w-full' : '';

    return (
        <div className={`${widthClass}`}>
            {label !== undefined && label !== null && label !== '' && (
                <label
                    htmlFor={inputId}
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    {label}
                </label>
            )}
            <div className="relative">
                {leftIcon !== undefined && leftIcon !== null && (
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        {leftIcon}
                    </div>
                )}
                <input
                    id={inputId}
                    className={`
            ${widthClass}
            px-4 py-3
            ${leftIcon !== undefined && leftIcon !== null ? 'pl-10' : ''}
            ${rightIcon !== undefined && rightIcon !== null ? 'pr-10' : ''}
            border rounded-lg
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${error !== undefined && error !== null && error !== '' ? 'border-red-500' : 'border-gray-300'}
            text-base
            ${className}
          `}
                    {...props}
                />
                {rightIcon !== undefined && rightIcon !== null && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        {rightIcon}
                    </div>
                )}
            </div>
            {error !== undefined && error !== null && error !== '' && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};
