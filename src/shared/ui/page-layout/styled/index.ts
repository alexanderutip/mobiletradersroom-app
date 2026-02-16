import { styled, Box } from '@mui/material';

export const StyledPage = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'withBottomMenu'
})<{ withBottomMenu?: boolean }>(({ theme, withBottomMenu }) => ({
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default,
    paddingBottom: theme.spacing(
        withBottomMenu
            ? theme.custom.spacing.page.bottomOffsetWithMenu
            : theme.custom.spacing.page.bottomOffset
    )
}));

export const StyledContent = styled(Box)(({ theme }) => ({
    padding: theme.spacing(theme.custom.spacing.screen.indent)
}));
