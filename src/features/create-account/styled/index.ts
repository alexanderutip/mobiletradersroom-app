import {
    styled,
    FormControl as MuiFormControl,
    Box,
    MenuItem as MuiMenuItem,
    Select as MuiSelect,
    InputLabel as MuiInputLabel
} from '@mui/material';

export const StyledForm = styled('form')(() => ({
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
}));

export const StyledFormControl = styled(MuiFormControl)(() => ({
    width: '100%'
}));

export const StyledDepositField = styled(Box)(() => ({
    width: '100%'
}));

export const StyledInputLabel = styled(MuiInputLabel)(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    color: theme.palette.text.secondary,
    '&.Mui-focused': {
        color: theme.palette.text.secondary
    }
}));

export const StyledSelect = styled(MuiSelect)(({ theme }) => ({
    color: theme.palette.text.primary,
    '& .MuiTouchRipple-root': {
        display: 'none'
    },
    '& .MuiOutlinedInput-root': {
        backgroundColor: theme.palette.input.fill
    },
    '& .MuiSelect-select': {
        color: theme.palette.text.primary
    },
    '& .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.input.stroke,
        transition: 'border-color 0.15s ease'
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.input.stroke
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.input.stroke
    },
    '& .MuiSvgIcon-root': {
        color: theme.palette.text.secondary
    }
}));

export const StyledMenuItem = styled(MuiMenuItem)(({ theme }) => ({
    color: theme.palette.text.primary,
    '&.Mui-selected': {
        backgroundColor: theme.palette.selector.active.background,
        color: theme.palette.selector.active.color,
        '&.Mui-focusVisible': {
            backgroundColor: theme.palette.selector.active.background
        }
    }
}));
