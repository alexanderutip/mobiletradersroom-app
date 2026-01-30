import { styled, Box, IconButton } from '@mui/material';

export const StyledHeader = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '8px',
    padding: '0 16px',
    flex: 1
}));

export const StyledBackButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.text.primary,
    padding: theme.spacing(1)
}));
