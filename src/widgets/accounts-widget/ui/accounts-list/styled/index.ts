import { styled, Box, Button } from '@mui/material';

import { SPACING_TWO, SPACING_THREE } from 'shared/constants';

export const StyledAccountsList = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_TWO),
    width: '100%'
}));

export const StyledExpandButton = styled(Button)(({ theme }) => ({
    textTransform: 'none',
    color: theme.palette.text.primary,
    padding: theme.spacing(SPACING_THREE),
    marginTop: theme.spacing(SPACING_TWO),
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper
}));

export const StyledExpandIcon = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isExpanded'
})<{ isExpanded: boolean }>(({ isExpanded }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: 'transform 0.2s ease'
}));
