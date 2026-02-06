import { styled, Box, Grid, Typography } from '@mui/material';

export const StyledGrid = styled(Grid)(() => ({
    marginTop: '4px'
}));

export const StyledGridItem = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    padding: '4px',
    textAlign: 'center'
}));

export const StyledItemText = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
    color: theme.palette.text.secondary
}));
