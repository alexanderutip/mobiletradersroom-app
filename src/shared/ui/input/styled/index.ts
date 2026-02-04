import { styled, Box, InputBase, InputLabel, IconButton } from '@mui/material';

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
    marginBottom: '2px'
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
}>(({ theme, hasLeftIcon, hasRightIcon, hasError }) => ({
    width: '100%',
    padding: '4px 6px',
    paddingLeft: hasLeftIcon ? '16px' : '6px',
    paddingRight: hasRightIcon ? '16px' : '6px',
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${hasError ? theme.palette.error.main : theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight,
    '&:focus': {
        outline: 'none',
        borderColor: hasError ? theme.palette.error.main : theme.palette.primary.main,
        boxShadow: `0 0 0 2px ${hasError ? theme.palette.error.light : theme.palette.primary.light}40`
    },
    '&:focus-visible': {
        outline: 'none'
    }
}));

export const StyledIconContainer = styled(Box)(({ theme }) => ({
    position: 'absolute',
    left: '6px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: theme.palette.text.disabled,
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none'
}));

export const StyledRightIconContainer = styled(Box)(({ theme }) => ({
    position: 'absolute',
    right: '6px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: theme.palette.text.disabled,
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none'
}));

export const StyledIconButton = styled(IconButton)(({ theme }) => ({
    position: 'absolute',
    right: '6px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: theme.palette.text.disabled,
    padding: '4px',
    minWidth: '28px',
    width: '28px',
    height: '28px',
    '& svg': {
        width: '24px',
        height: '24px',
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
    marginTop: '2px',
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    color: theme.palette.error.main
}));
