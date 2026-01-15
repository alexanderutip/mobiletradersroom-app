import { ButtonProps as MuiButtonProps } from '@mui/material';

import type { ReactNode } from 'react';

import { StyledButton } from './styled';

interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
    fullWidth?: boolean;
}

export const Button = ({
    children,
    variant = 'primary',
    fullWidth = false,
    disabled,
    type = 'button',
    ...props
}: ButtonProps) => (
    <StyledButton
        customVariant={variant}
        fullWidth={fullWidth}
        disabled={disabled}
        type={type}
        {...props}
    >
        {children}
    </StyledButton>
);
