import { styled, Box, Typography } from '@mui/material';

import { SPACING_FOUR } from 'shared/constants';

export const StyledCard = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(SPACING_FOUR),
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
}));

export const StyledContent = styled(Box)({
    flex: 1
});

export const StyledTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: 600,
    color: theme.palette.text.headlinePrimary
}));

export const StyledSubtitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.caption.fontSize,
    color: theme.palette.text.secondary
}));
