import { styled, Box, Typography } from '@mui/material';

import { SPACING_HALF, SPACING_ONE, SPACING_TWO } from 'shared/constants';

export const StyledPaymentsSection = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_ONE),
    padding: theme.spacing(SPACING_TWO),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`
}));

export const StyledPaymentsTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.h6.fontSize,
    fontWeight: theme.typography.h6.fontWeight,
    marginBottom: theme.spacing(SPACING_ONE),
    color: theme.palette.text.headlineSecondary
}));

export const StyledPaymentItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(SPACING_ONE),
    padding: theme.spacing(SPACING_ONE),
    borderRadius: theme.shape.borderRadius,
    '&:hover': {
        backgroundColor: theme.palette.action.hover
    }
}));

export const StyledPaymentIcon = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '32px'
}));

export const StyledPaymentInfo = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: theme.spacing(SPACING_HALF)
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
