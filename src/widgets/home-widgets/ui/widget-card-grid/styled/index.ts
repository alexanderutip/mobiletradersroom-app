import { styled, Box, Grid, Typography } from '@mui/material';

export const StyledGrid = styled(Grid)(() => ({
    marginTop: '4px'
}));

export const StyledGridItem = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.grey[50],
    borderRadius: theme.shape.borderRadius,
    padding: '4px',
    textAlign: 'center'
}));

export const StyledItemText = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.caption.fontSize,
    color: theme.palette.text.disabled
}));
