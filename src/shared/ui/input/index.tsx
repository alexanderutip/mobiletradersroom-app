import { useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { EyeIcon, EyeOffIcon } from '../icons';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    fullWidth?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    showPasswordToggle?: boolean;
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
    showPasswordToggle = false,
    className = '',
    id,
    type,
    value,
    onFocus,
    onBlur,
    ...props
}: InputProps) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const inputId = id || `input-${Math.random().toString(RADIX_BASE).substr(ID_START_INDEX, ID_LENGTH)}`;
    const widthClass = fullWidth ? 'w-full' : '';
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;
    const hasValue = Boolean(value && String(value).length > 0);
    const shouldShowEyeIcon = showPasswordToggle && isPassword && (hasValue || isFocused);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(true);
        onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(false);
        onBlur?.(e);
    };

    const handleTogglePassword = () => {
        setShowPassword((prev) => !prev);
    };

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
                    type={inputType}
                    value={value}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className={`
            ${widthClass}
            px-4 py-3
            ${leftIcon !== undefined && leftIcon !== null ? 'pl-10' : ''}
            ${(rightIcon !== undefined && rightIcon !== null) || shouldShowEyeIcon ? 'pr-10' : ''}
            border rounded-lg
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${error !== undefined && error !== null && error !== '' ? 'border-red-500' : 'border-gray-300'}
            text-base
            ${className}
          `}
                    {...props}
                />
                {shouldShowEyeIcon && (
                    <button
                        type="button"
                        onClick={handleTogglePassword}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                        tabIndex={-1}
                    >
                        {showPassword ? (
                            <EyeOffIcon className="w-5 h-5" />
                        ) : (
                            <EyeIcon className="w-5 h-5" />
                        )}
                    </button>
                )}
                {rightIcon !== undefined && rightIcon !== null && !shouldShowEyeIcon && (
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
