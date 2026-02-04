import { styled, Box, Typography } from '@mui/material';

export const StyledCard = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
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
    fontWeight: theme.typography.body1.fontWeight,
    color: theme.palette.text.headlinePrimary,
    marginBottom: '2px'
}));

export const StyledSubtitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
    color: theme.palette.text.secondary
}));
