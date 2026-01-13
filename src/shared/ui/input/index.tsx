import { useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { EyeIcon, EyeOffIcon } from '../icons';
import {
    StyledInputContainer,
    StyledLabel,
    StyledInputWrapper,
    StyledInput,
    StyledIconContainer,
    StyledRightIconContainer,
    StyledIconButton,
    StyledErrorText
} from './styled';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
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
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;
    const hasValue = Boolean(value && String(value).length > 0);
    // Показываем иконку для полей пароля всегда, когда включен showPasswordToggle
    const shouldShowEyeIcon = showPasswordToggle && isPassword;
    const hasError = Boolean(error);
    const hasLeftIcon = Boolean(leftIcon);
    const hasRightIcon = Boolean(rightIcon && !shouldShowEyeIcon);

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
        <StyledInputContainer fullWidth={fullWidth}>
            {label !== undefined && label !== null && label !== '' && (
                <StyledLabel htmlFor={inputId}>
                    {label}
                </StyledLabel>
            )}
            <StyledInputWrapper>
                {hasLeftIcon && (
                    <StyledIconContainer>
                        {leftIcon}
                    </StyledIconContainer>
                )}
                <StyledInput
                    hasLeftIcon={hasLeftIcon}
                    hasRightIcon={hasRightIcon || shouldShowEyeIcon}
                    hasError={hasError}
                    inputProps={{
                        id: inputId,
                        type: inputType,
                        value: value,
                        onFocus: handleFocus,
                        onBlur: handleBlur,
                        ...props
                    }}
                />
                {shouldShowEyeIcon && (
                    <StyledIconButton
                        type="button"
                        onClick={handleTogglePassword}
                        tabIndex={-1}
                        aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                    >
                        {showPassword ? (
                            // Пароль виден - показываем иконку закрытого глаза (скрыть)
                            <EyeOffIcon />
                        ) : (
                            // Пароль скрыт - показываем иконку открытого глаза (показать)
                            <EyeIcon />
                        )}
                    </StyledIconButton>
                )}
                {hasRightIcon && (
                    <StyledRightIconContainer>
                        {rightIcon}
                    </StyledRightIconContainer>
                )}
            </StyledInputWrapper>
            {hasError && (
                <StyledErrorText>{error}</StyledErrorText>
            )}
        </StyledInputContainer>
    );
};
