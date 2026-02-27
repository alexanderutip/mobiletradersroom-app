import { styled, Typography, Box } from '@mui/material';

/** Контейнер заголовка и описания: ширина формы, выравнивание по левому краю */
export const StyledAuthPageHeadingRoot = styled(Box)(({ theme }) => ({
    width: '100%',
    textAlign: 'left',
    marginBottom: theme.spacing(theme.custom.spacing.form.gap)
}));

export const StyledAuthPageHeadingTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.h4.fontSize,
    fontWeight: theme.typography.h4.fontWeight,
    color: theme.palette.text.headlinePrimary,
    marginBottom: theme.spacing(theme.custom.spacing.title.marginBottom)
}));

export const StyledAuthPageHeadingDescription = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight,
    color: theme.palette.text.primary
}));
