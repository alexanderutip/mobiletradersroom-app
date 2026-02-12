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
            backgroundColor: cta.background,
            color: cta.text,
            '&:active': {
                backgroundColor: cta.backgroundActive
            },
            '&:disabled': {
                backgroundColor: cta.backgroundDisabled,
                color: cta.textDisabled,
                opacity: 1,
                cursor: 'not-allowed'
            }
        },
        secondary: {
            backgroundColor: secondary.background,
            color: secondary.text,
            border: `${BORDER_WIDTH}px solid ${secondary.border}`,
            '&:active': {
                backgroundColor: secondary.backgroundActive,
                color: secondary.textActive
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
            backgroundColor: secondary.background,
            color: secondary.text,
            border: `${BORDER_WIDTH}px solid ${secondary.border}`,
            '&:active': {
                backgroundColor: secondary.backgroundActive,
                color: secondary.textActive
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
