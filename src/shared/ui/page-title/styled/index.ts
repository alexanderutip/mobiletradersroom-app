import { styled, Typography } from '@mui/material';

import { DEFAULT_SPACING } from 'shared/constants';

interface StyledTitleProps {
    withMargin?: boolean;
}

export const StyledTitle = styled(Typography)<StyledTitleProps>(({ theme, withMargin }) => ({
    fontSize: theme.typography.h4.fontSize,
    fontWeight: theme.typography.h4.fontWeight,
    color: theme.palette.text.headlinePrimary,
    ...(withMargin && {
        marginBottom: theme.spacing(theme.custom.spacing.title?.marginBottom ?? DEFAULT_SPACING.title.marginBottom)
    })
}));
