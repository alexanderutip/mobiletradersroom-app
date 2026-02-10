import { styled, Box, InputBase, InputLabel, IconButton } from '@mui/material';

import { DEFAULT_SPACING } from 'shared/constants';

const ICON_BUTTON_SIZE = 28;
const ICON_SIZE = 24;
const AUTOFILL_TRANSITION_DURATION_S = 5000;

export const StyledInputContainer = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'fullWidth'
})<{ fullWidth?: boolean }>(({ fullWidth }) => ({
    width: fullWidth ? '100%' : 'auto'
}));

export const StyledLabel = styled(InputLabel)(({ theme }) => ({
    display: 'block',
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(theme.custom.spacing.input?.labelMarginBottom
        ?? DEFAULT_SPACING.input.labelMarginBottom)
}));

export const StyledInputWrapper = styled(Box)({
    position: 'relative'
});

export const StyledInput = styled(InputBase, {
    shouldForwardProp: (prop) => prop !== 'hasLeftIcon' && prop !== 'hasRightIcon' && prop !== 'hasError'
})<{
    hasLeftIcon?: boolean;
    hasRightIcon?: boolean;
    hasError?: boolean;
}>(({ theme, hasLeftIcon, hasRightIcon, hasError }) => {
    const { input } = theme.custom.spacing;
    const py = input?.paddingY ?? DEFAULT_SPACING.input.paddingY;
    const px = input?.paddingX ?? DEFAULT_SPACING.input.paddingX;
    const pxIcon = input?.paddingXWithIcon ?? DEFAULT_SPACING.input.paddingXWithIcon;

    return {
        width: '100%',
        padding: theme.spacing(py, px),
        paddingLeft: theme.spacing(hasLeftIcon ? pxIcon : px),
        paddingRight: theme.spacing(hasRightIcon ? pxIcon : px),
        color: theme.palette.text.primary,
        backgroundColor: theme.palette.input.fill,
        border: `1px solid ${hasError ? theme.palette.error.main : theme.palette.input.stroke}`,
        borderRadius: theme.shape.borderRadius,
        fontSize: theme.typography.body1.fontSize,
        fontWeight: theme.typography.body1.fontWeight,
        '&:focus': {
            outline: 'none'
        },
        '&:focus-visible': {
            outline: 'none'
        },
        '& input:-webkit-autofill': {
            WebkitTextFillColor: theme.palette.text.primary,
            transition: `background-color ${AUTOFILL_TRANSITION_DURATION_S}s ease 0s`
        }
    };
});

export const StyledIconContainer = styled(Box)(({ theme }) => ({
    position: 'absolute',
    left: theme.spacing(theme.custom.spacing.input?.paddingX ?? DEFAULT_SPACING.input.paddingX),
    top: '50%',
    transform: 'translateY(-50%)',
    color: theme.palette.text.disabled,
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none'
}));

export const StyledRightIconContainer = styled(Box)(({ theme }) => ({
    position: 'absolute',
    right: theme.spacing(theme.custom.spacing.input?.paddingX ?? DEFAULT_SPACING.input.paddingX),
    top: '50%',
    transform: 'translateY(-50%)',
    color: theme.palette.text.disabled,
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none'
}));

export const StyledIconButton = styled(IconButton)(({ theme }) => ({
    position: 'absolute',
    right: theme.spacing(theme.custom.spacing.input?.paddingX ?? DEFAULT_SPACING.input.paddingX),
    top: '50%',
    transform: 'translateY(-50%)',
    color: theme.palette.text.disabled,
    padding: theme.spacing(theme.custom.spacing.input?.paddingY ?? DEFAULT_SPACING.input.paddingY),
    minWidth: `${ICON_BUTTON_SIZE}px`,
    width: `${ICON_BUTTON_SIZE}px`,
    height: `${ICON_BUTTON_SIZE}px`,
    '& svg': {
        width: `${ICON_SIZE}px`,
        height: `${ICON_SIZE}px`,
        overflow: 'visible'
    },
    '&:hover': {
        color: theme.palette.text.secondary,
        backgroundColor: 'transparent'
    },
    '&:focus': {
        outline: 'none'
    }
}));

export const StyledErrorText = styled('p')(({ theme }) => ({
    marginTop: theme.spacing(theme.custom.spacing.input?.errorMarginTop ?? DEFAULT_SPACING.input.errorMarginTop),
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    color: theme.palette.error.main
}));
