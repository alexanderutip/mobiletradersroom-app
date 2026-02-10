import { styled, Box } from '@mui/material';

export const StyledCard = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(theme.custom.spacing.content.padding),
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.gap.three)
}));
