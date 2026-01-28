import { styled, FormControl as MuiFormControl, Box, MenuItem as MuiMenuItem } from '@mui/material';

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

export const StyledMenuItem = styled(MuiMenuItem)(({ theme }) => ({
    '&.Mui-selected': {
        backgroundColor: theme.palette.mode === 'dark'
            ? 'rgba(255, 255, 255, 0.16)'
            : 'rgba(0, 0, 0, 0.08)',
        '&:hover': {
            backgroundColor: theme.palette.mode === 'dark'
                ? 'rgba(255, 255, 255, 0.2)'
                : 'rgba(0, 0, 0, 0.12)'
        },
        '&.Mui-focusVisible': {
            backgroundColor: theme.palette.mode === 'dark'
                ? 'rgba(255, 255, 255, 0.2)'
                : 'rgba(0, 0, 0, 0.12)'
        }
    }
}));
