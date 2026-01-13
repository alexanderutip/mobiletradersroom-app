import { styled, Button, Box, Typography } from '@mui/material';

export const StyledButton = styled(Button)(({ theme }) => ({
    width: '100%',
    marginTop: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: theme.typography.body2.fontSize,
    color: theme.palette.text.secondary,
    textTransform: 'none',
    '&:hover': {
        backgroundColor: 'transparent',
        color: theme.palette.text.primary
    }
}));

export const StyledIcon = styled('span', {
    shouldForwardProp: (prop) => prop !== 'isExpanded'
})<{ isExpanded?: boolean }>(({ isExpanded }) => ({
    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: 'transform 0.2s'
}));

export const StyledContent = styled(Box)(({ theme }) => ({
    marginTop: '6px',
    paddingTop: '6px',
    borderTop: `1px solid ${theme.palette.divider}`
}));

export const StyledContentText = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    color: theme.palette.text.secondary
}));
