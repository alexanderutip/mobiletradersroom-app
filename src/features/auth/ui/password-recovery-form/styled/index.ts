import { styled, Box } from '@mui/material';

export const StyledForm = styled('form')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.form.gap)
}));

export const StyledButtonsContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: theme.spacing(theme.custom.spacing.form.gap)
}));
