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
        backgroundColor: theme.palette.background.paper
    },
    '& .MuiSelect-select': {
        color: theme.palette.text.primary
    },
    '& .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.divider,
        transition: 'border-color 0.15s ease'
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.text.secondary
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: theme.palette.primary.main
    },
    '& .MuiSvgIcon-root': {
        color: theme.palette.text.secondary
    }
}));

export const StyledMenuItem = styled(MuiMenuItem)(({ theme }) => ({
    color: theme.palette.text.primary,
    '&.Mui-selected': {
        backgroundColor: theme.palette.action.selected,
        '&.Mui-focusVisible': {
            backgroundColor: theme.palette.action.focus
        }
    }
}));
