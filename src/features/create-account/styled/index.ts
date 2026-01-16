import { styled, FormControl as MuiFormControl, Box } from '@mui/material';

export const StyledForm = styled(Box)(() => ({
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
