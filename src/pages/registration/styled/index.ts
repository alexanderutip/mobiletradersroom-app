import { styled, Box, Container } from '@mui/material';

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.default,
    padding: '16px 8px'
}));

export const StyledContainer = styled(Container)(() => ({
    width: '100%',
    maxWidth: '448px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
}));

export const StyledHeader = styled(Box)({
    display: 'flex',
    justifyContent: 'flex-end'
});
