import { styled, MenuItem, Box, Typography } from '@mui/material';

import { SPACING_HALF, SPACING_ONE, SPACING_TWO } from 'shared/constants';

const MENU_ITEM_MIN_WIDTH = '350px';
const BALANCE_GAP = '4px';
const BALANCE_AMOUNT_WIDTH = '110px';
const CURRENCY_WIDTH = '45px';

export const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(1, SPACING_TWO),
    minWidth: MENU_ITEM_MIN_WIDTH,
    '&.Mui-selected': {
        backgroundColor: theme.palette.selector.active.background,
        color: theme.palette.selector.active.color,
        '&:hover': {
            backgroundColor: theme.palette.selector.active.background
        },
        '&.Mui-focusVisible': {
            backgroundColor: theme.palette.selector.active.background
        }
    }
}));

export const StyledAccountInfo = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_HALF),
    flex: 1,
    width: '100%'
}));

export const StyledAccountRow = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: theme.spacing(SPACING_ONE),
    width: '100%'
}));

export const StyledAccountType = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight,
    color: theme.palette.text.primary,
    flexShrink: 0
}));

export const StyledAccountBalance = styled(Box)(() => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: BALANCE_GAP,
    flexShrink: 0,
    width: `calc(${BALANCE_AMOUNT_WIDTH} + ${BALANCE_GAP} + ${CURRENCY_WIDTH})`
}));

export const StyledBalanceAmount = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight,
    color: theme.palette.text.primary,
    textAlign: 'right',
    width: BALANCE_AMOUNT_WIDTH,
    display: 'inline-block'
}));

export const StyledBalanceCurrency = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight,
    color: theme.palette.text.secondary,
    width: CURRENCY_WIDTH,
    display: 'inline-block'
}));
