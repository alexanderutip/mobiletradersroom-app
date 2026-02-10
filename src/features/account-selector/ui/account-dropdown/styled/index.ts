import { styled, MenuItem, Box, Typography } from '@mui/material';

const BALANCE_GAP = '8px';
const LIST_PADDING_VERTICAL = 1.5;
const LIST_PADDING_HORIZONTAL = 4;

export const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: theme.spacing(theme.custom.spacing.list?.paddingVertical ?? LIST_PADDING_VERTICAL),
    paddingBottom: theme.spacing(theme.custom.spacing.list?.paddingVertical ?? LIST_PADDING_VERTICAL),
    paddingLeft: theme.spacing(theme.custom.spacing.list?.paddingHorizontal ?? LIST_PADDING_HORIZONTAL),
    paddingRight: theme.spacing(theme.custom.spacing.list?.paddingHorizontal ?? LIST_PADDING_HORIZONTAL),
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    boxSizing: 'border-box',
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
    gap: theme.spacing(theme.custom.spacing.gap.half),
    flex: 1,
    minWidth: 0,
    overflow: 'hidden'
}));

export const StyledAccountRow = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: theme.spacing(theme.custom.spacing.gap.one),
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
    flexShrink: 0
}));

export const StyledBalanceAmount = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight,
    color: theme.palette.text.primary,
    textAlign: 'right',
    display: 'inline-block',
    padding: 0,
    boxSizing: 'border-box'
}));

export const StyledBalanceCurrency = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight,
    color: theme.palette.text.secondary,
    display: 'inline-block',
    textAlign: 'right',
    padding: 0,
    boxSizing: 'border-box'
}));
