import { styled, Box, Typography } from '@mui/material';

export const StyledCard = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[1],
    border: `1px solid ${theme.palette.divider}`,
    padding: '6px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
}));

export const StyledContent = styled(Box)({
    flex: 1
});

export const StyledTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: 600,
    color: theme.palette.text.primary,
    marginBottom: '2px'
}));

export const StyledSubtitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.caption.fontSize,
    color: theme.palette.text.secondary
}));
