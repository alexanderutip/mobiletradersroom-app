import { Button as MuiButton } from '@mui/material';
import { styled } from '@mui/material/styles';

import { DEFAULT_SPACING } from 'shared/constants';

const BORDER_WIDTH = 2;
const TRANSITION_MS = 200;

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
            border: `${BORDER_WIDTH}px solid transparent`,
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
            border: `${BORDER_WIDTH}px solid ${secondary.border}`,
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
        padding: theme.spacing(
            theme.custom.spacing.button?.paddingY ?? DEFAULT_SPACING.button.paddingY,
            theme.custom.spacing.button?.paddingX ?? DEFAULT_SPACING.button.paddingX
        ),
        borderRadius: theme.shape.borderRadius,
        fontWeight: theme.typography.button.fontWeight,
        fontSize: theme.typography.button.fontSize,
        transition: `background-color ${TRANSITION_MS}ms, color ${TRANSITION_MS}ms, border-color ${TRANSITION_MS}ms`,
        textTransform: 'none',
        ...variants[customVariant]
    };
});
