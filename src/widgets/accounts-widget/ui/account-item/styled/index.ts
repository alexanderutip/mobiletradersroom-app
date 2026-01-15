import { styled, Box, Typography } from '@mui/material';

export const StyledAccountItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px',
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.default,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    '&:hover': {
        backgroundColor: theme.palette.action.hover,
        borderColor: theme.palette.primary.main
    }
}));

export const StyledAccountInfo = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    flex: 1
});

export const StyledAccountType = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    fontWeight: 600,
    color: theme.palette.text.primary
}));

export const StyledAccountNumber = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.caption.fontSize,
    color: theme.palette.text.secondary
}));

export const StyledAccountBalance = styled(Box)({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '4px'
});

export const StyledBalanceAmount = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: 600,
    color: theme.palette.text.primary
}));

export const StyledBalanceCurrency = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    color: theme.palette.text.secondary
}));
