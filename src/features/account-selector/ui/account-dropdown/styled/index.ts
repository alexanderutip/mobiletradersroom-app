import { styled, MenuItem, Box, Typography } from '@mui/material';

const SPACING_ONE = 1;
const SPACING_TWO = 2;
const SPACING_HALF = 0.5;
const MENU_ITEM_MIN_WIDTH = '250px';
const BALANCE_GAP = '4px';

export const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(1, SPACING_TWO),
    minWidth: MENU_ITEM_MIN_WIDTH,
    '&.Mui-selected': {
        backgroundColor: theme.palette.action.selected,
        '&:hover': {
            backgroundColor: theme.palette.action.hover
        },
        '&.Mui-focusVisible': {
            backgroundColor: theme.palette.action.focus
        }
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

export const StyledAccountBalance = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: BALANCE_GAP,
    marginLeft: theme.spacing(SPACING_ONE)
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
