import { styled, Button, Box, Typography } from '@mui/material';

import { SPACING_THREE } from 'shared/constants';

export const StyledButton = styled(Button)(({ theme }) => ({
    width: '100%',
    marginTop: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontSize: theme.typography.body2.fontSize,
    color: theme.palette.text.primary,
    textTransform: 'none'
}));

export const StyledIcon = styled('span', {
    shouldForwardProp: (prop) => prop !== 'isExpanded'
})<{ isExpanded?: boolean }>(({ isExpanded }) => ({
    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: 'transform 0.2s'
}));

export const StyledContent = styled(Box)(({ theme }) => ({
    marginTop: 0,
    paddingTop: theme.spacing(SPACING_THREE),
    borderTop: `1px solid ${theme.palette.divider}`
}));

export const StyledContentText = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    color: theme.palette.text.primary
}));
