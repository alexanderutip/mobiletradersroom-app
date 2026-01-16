import { styled, Box, Typography } from '@mui/material';

const SPACING_ONE = 1;
const SPACING_TWO = 2;
const SPACING_HALF = 0.5;

export const StyledAccountCard = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(SPACING_TWO),
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginBottom: theme.spacing(SPACING_ONE),
    '&:hover': {
        backgroundColor: theme.palette.action.hover,
        borderColor: theme.palette.primary.main
    },
    '&:last-child': {
        marginBottom: 0
    }
}));

export const StyledAccountInfo = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_HALF),
    flex: 1
}));

export const StyledAccountType = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: 600,
    color: theme.palette.text.primary
}));

export const StyledAccountNumber = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.caption.fontSize,
    color: theme.palette.text.secondary
}));

export const StyledAccountBalance = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(SPACING_HALF),
    marginRight: theme.spacing(SPACING_ONE)
}));

export const StyledBalanceAmount = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: 600,
    color: theme.palette.text.primary
}));

export const StyledBalanceCurrency = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    color: theme.palette.text.secondary
}));

export const StyledChevronIcon = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    color: theme.palette.text.secondary
}));
