import { Button as MuiButton } from '@mui/material';
import { styled } from '@mui/material/styles';

export const StyledButton = styled(MuiButton, {
    shouldForwardProp: (prop) => prop !== 'customVariant'
})<{ customVariant?: 'primary' | 'secondary' | 'outline' }>(({ theme, customVariant = 'primary' }) => {
    const variants: Record<'primary' | 'secondary' | 'outline', Record<string, unknown>> = {
        primary: {
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText || '#ffffff',
            '&:hover': {
                backgroundColor: theme.palette.primary.dark
            },
            '&:active': {
                backgroundColor: theme.palette.primary.dark
            }
        },
        secondary: {
            backgroundColor: theme.palette.secondary.light,
            color: theme.palette.text.primary,
            '&:hover': {
                backgroundColor: theme.palette.secondary.main
            },
            '&:active': {
                backgroundColor: theme.palette.secondary.dark
            }
        },
        outline: {
            border: `2px solid ${theme.palette.primary.main}`,
            color: theme.palette.primary.main,
            backgroundColor: 'transparent',
            '&:hover': {
                backgroundColor: theme.palette.primary.light,
                opacity: 0.1
            },
            '&:active': {
                backgroundColor: theme.palette.primary.light,
                opacity: 0.2
            }
        }
    };

    return {
        padding: '6px 12px',
        borderRadius: theme.shape.borderRadius,
        fontWeight: theme.typography.button.fontWeight,
        fontSize: theme.typography.button.fontSize,
        transition: 'background-color 200ms, color 200ms',
        textTransform: 'none',
        '&:disabled': {
            opacity: 0.5,
            cursor: 'not-allowed'
        },
        ...variants[customVariant]
    };
});
