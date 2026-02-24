import { styled, Box, InputBase, InputLabel, IconButton } from '@mui/material';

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
    marginBottom: theme.spacing(theme.custom.spacing.input.labelMarginBottom)
}));

export const StyledInputWrapper = styled(Box)({
    position: 'relative'
});

export const StyledInput = styled(InputBase, {
    shouldForwardProp: (prop) =>
        prop !== 'hasLeftIcon' && prop !== 'hasRightIcon' && prop !== 'hasError' && prop !== 'readOnlyStyle'
})<{
    hasLeftIcon?: boolean;
    hasRightIcon?: boolean;
    hasError?: boolean;
    readOnlyStyle?: boolean;
}>(({ theme, hasLeftIcon, hasRightIcon, hasError, readOnlyStyle }) => {
    const { input } = theme.custom.spacing;
    const { paddingY: py, paddingX: px, paddingXWithIcon: pxIcon } = input;
    const fill = readOnlyStyle && theme.palette.input.fillDisabled
        ? theme.palette.input.fillDisabled
        : theme.palette.input.fill;
    const textColor = readOnlyStyle ? theme.palette.text.secondary : theme.palette.text.primary;

    return {
        width: '100%',
        padding: theme.spacing(py, px),
        paddingLeft: theme.spacing(hasLeftIcon ? pxIcon : px),
        paddingRight: theme.spacing(hasRightIcon ? pxIcon : px),
        color: textColor,
        backgroundColor: fill,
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
        '& input': {
            color: textColor
        },
        '& input:-webkit-autofill': {
            WebkitTextFillColor: textColor,
            transition: `background-color ${AUTOFILL_TRANSITION_DURATION_S}s ease 0s`
        }
    };
});

export const StyledIconContainer = styled(Box)(({ theme }) => ({
    position: 'absolute',
    left: theme.spacing(theme.custom.spacing.input.paddingX),
    top: '50%',
    transform: 'translateY(-50%)',
    color: theme.palette.text.disabled,
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none'
}));

export const StyledRightIconContainer = styled(Box)(({ theme }) => ({
    position: 'absolute',
    right: theme.spacing(theme.custom.spacing.input.paddingX),
    top: '50%',
    transform: 'translateY(-50%)',
    color: theme.palette.text.disabled,
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none'
}));

export const StyledIconButton = styled(IconButton)(({ theme }) => ({
    position: 'absolute',
    right: theme.spacing(theme.custom.spacing.input.paddingX),
    top: '50%',
    transform: 'translateY(-50%)',
    color: theme.palette.text.disabled,
    padding: theme.spacing(theme.custom.spacing.input.paddingY),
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
    marginTop: theme.spacing(theme.custom.spacing.input.errorMarginTop),
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    color: theme.palette.error.main
}));
