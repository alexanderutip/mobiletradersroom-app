import { Button as MuiButton } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledButton = styled(MuiButton, {
    shouldForwardProp: (prop) => prop !== 'customVariant'
})<{ customVariant?: 'primary' | 'secondary' | 'outline' }>(({ theme, customVariant = 'primary' }) => {
    const { cta, secondary } = theme.palette.buttons;

    const variants: Record<'primary' | 'secondary' | 'outline', Record<string, unknown>> = {
        primary: {
            backgroundColor: cta.backgroundActive,
            color: cta.text,
            '&:hover': {
                backgroundColor: cta.backgroundActive
            },
            '&:active': {
                backgroundColor: cta.backgroundActive
            },
            '&:disabled': {
                backgroundColor: cta.backgroundDisabled,
                color: cta.text,
                opacity: 1,
                cursor: 'not-allowed'
            }
        },
        secondary: {
            backgroundColor: secondary.backgroundActive,
            color: secondary.textActive,
            border: '2px solid transparent',
            '&:hover': {
                backgroundColor: secondary.backgroundActive
            },
            '&:active': {
                backgroundColor: secondary.backgroundActive
            },
            '&:disabled': {
                backgroundColor: secondary.backgroundDisabled,
                borderColor: secondary.border,
                color: secondary.textDisabled,
                opacity: 1,
                cursor: 'not-allowed'
            }
        },
        outline: {
            backgroundColor: secondary.backgroundActive,
            color: secondary.textActive,
            border: `2px solid ${secondary.border}`,
            '&:hover': {
                backgroundColor: secondary.backgroundActive
            },
            '&:active': {
                backgroundColor: secondary.backgroundActive
            },
            '&:disabled': {
                backgroundColor: secondary.backgroundDisabled,
                borderColor: secondary.border,
                color: secondary.textDisabled,
                opacity: 1,
                cursor: 'not-allowed'
            }
        }
    };

    return {
        padding: '6px 12px',
        borderRadius: theme.shape.borderRadius,
        fontWeight: theme.typography.button.fontWeight,
        fontSize: theme.typography.button.fontSize,
        transition: 'background-color 200ms, color 200ms, border-color 200ms',
        textTransform: 'none',
        ...variants[customVariant]
    };
});
