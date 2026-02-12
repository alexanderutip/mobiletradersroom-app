import { styled, Box, Typography } from '@mui/material';

import { DEFAULT_SPACING } from 'shared/constants';

const ICON_MIN_WIDTH = 32;

export const StyledPaymentsSection = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.gap.two),
    padding: theme.spacing(theme.custom.spacing.content.padding),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`
}));

export const StyledPaymentsTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.h6.fontSize,
    fontWeight: theme.typography.h6.fontWeight,
    marginBottom: theme.spacing(theme.custom.spacing.gap.two),
    color: theme.palette.text.headlineSecondary
}));

export const StyledPaymentItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.gap.two),
    padding: theme.spacing(
        theme.custom.spacing.list?.paddingVertical ?? DEFAULT_SPACING.list.paddingVertical,
        theme.custom.spacing.list?.paddingHorizontal ?? DEFAULT_SPACING.list.paddingHorizontal
    ),
    borderRadius: theme.shape.borderRadius,
    '&:hover': {
        backgroundColor: theme.palette.action.hover
    }
}));

export const StyledPaymentIcon = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: `${ICON_MIN_WIDTH}px`
}));

export const StyledPaymentInfo = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: theme.spacing(theme.custom.spacing.gap.two)
}));

export const StyledPaymentSystem = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight
}));

export const StyledPaymentDate = styled(Typography)(() => ({}));

export const StyledPaymentAmount = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight
}));
