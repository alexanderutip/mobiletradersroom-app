import { styled, Box, Button } from '@mui/material';

export const StyledAccountsList = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '100%'
});

export const StyledExpandButton = styled(Button)(({ theme }) => ({
    textTransform: 'none',
    color: theme.palette.text.primary,
    padding: '12px',
    marginTop: '8px',
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.default,
    '&:hover': {
        backgroundColor: theme.palette.action.hover
    }
}));

export const StyledExpandIcon = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isExpanded'
})<{ isExpanded: boolean }>(({ isExpanded }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: 'transform 0.2s ease'
}));
