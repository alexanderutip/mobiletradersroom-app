import { styled, Typography } from '@mui/material';

interface StyledTitleProps {
    withMargin?: boolean;
}

export const StyledTitle = styled(Typography)<StyledTitleProps>(({ theme, withMargin }) => ({
    fontSize: theme.typography.h4.fontSize,
    fontWeight: 700,
    color: theme.palette.text.headlinePrimary,
    ...(withMargin && {
        marginBottom: '8px'
    })
}));
