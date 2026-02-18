import { styled } from '@mui/material/styles';

export const StyledForm = styled('form')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.form.gap),
    '& > button': {
        marginTop: theme.spacing(theme.custom.spacing.form.gap)
    }
}));
