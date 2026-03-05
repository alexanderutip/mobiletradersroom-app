import { useState, useRef, type InputHTMLAttributes, type ReactNode, ChangeEvent } from 'react';

import { EyeIcon, EyeOffIcon, ClearIcon } from 'shared/ui/icons';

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
    showPasswordToggleOnlyWhenFilledOrFocused?: boolean;
    showClearButton?: boolean;
    readOnlyStyle?: boolean;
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
    showPasswordToggleOnlyWhenFilledOrFocused = false,
    showClearButton = false,
    readOnlyStyle = false,
    id,
    type,
    value,
    onFocus,
    onBlur,
    onChange,
    ...props
}: InputProps) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const inputId = id || `input-${Math.random().toString(RADIX_BASE).substr(ID_START_INDEX, ID_LENGTH)}`;
    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;
    const hasValue = value !== undefined && value !== null && String(value).length > 0;
    const eyeVisibleByFocusOrValue = isFocused || hasValue;
    const shouldShowEyeIcon
        = showPasswordToggle
        && isPassword
        && (showPasswordToggleOnlyWhenFilledOrFocused ? eyeVisibleByFocusOrValue : true);
    const shouldShowClearButton = showClearButton && !shouldShowEyeIcon && isFocused && hasValue;
    const hasError = error !== undefined && error !== null;
    const hasErrorText = typeof error === 'string' && error.length > 0;
    const hasLeftIcon = Boolean(leftIcon);
    const hasRightIcon = shouldShowEyeIcon || shouldShowClearButton || Boolean(rightIcon);
    const showCustomRightIcon = hasRightIcon && !shouldShowEyeIcon && !shouldShowClearButton;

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
                    hasRightIcon={hasRightIcon}
                    hasError={hasError}
                    readOnlyStyle={readOnlyStyle}
                    inputRef={inputRef}
                    inputProps={{
                        id: inputId,
                        type: inputType,
                        value: value,
                        onFocus: handleFocus,
                        onBlur: handleBlur,
                        onChange,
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
                            <EyeOffIcon />
                        ) : (
                            <EyeIcon />
                        )}
                    </StyledIconButton>
                )}
                {shouldShowClearButton && (
                    <StyledIconButton
                        type="button"
                        onMouseDown={(e) => {
                            e.preventDefault();
                            // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
                            onChange?.({ target: { value: '' } } as ChangeEvent<HTMLInputElement>);
                            inputRef.current?.focus();
                        }}
                        tabIndex={-1}
                        aria-label="Очистить поле"
                    >
                        <ClearIcon />
                    </StyledIconButton>
                )}
                {showCustomRightIcon && (
                    <StyledRightIconContainer>
                        {rightIcon}
                    </StyledRightIconContainer>
                )}
            </StyledInputWrapper>
            {hasErrorText && (
                <StyledErrorText>{error}</StyledErrorText>
            )}
        </StyledInputContainer>
    );
};
