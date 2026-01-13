import { styled, Box } from '@mui/material';

export const StyledContainer = styled(Box)(() => ({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
}));

export const StyledForm = styled('form')(() => ({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
}));

export const StyledButtonsContainer = styled(Box)(() => ({
    display: 'flex',
    gap: '8px'
}));
