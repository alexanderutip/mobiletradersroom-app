import { styled, Box } from '@mui/material';

export const StyledCard = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[1],
    border: `1px solid ${theme.palette.divider}`,
    padding: '16px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
}));
