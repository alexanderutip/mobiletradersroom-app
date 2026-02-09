import { styled, Box, Paper, Link, Button as MuiButton } from '@mui/material';

export const StyledForm = styled('form')(() => ({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
}));

export const StyledCountryContainer = styled(Box)({
    position: 'relative'
});

export const StyledSuggestions = styled(Paper)(({ theme }) => ({
    position: 'absolute',
    zIndex: 10,
    width: '100%',
    marginTop: '2px',
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    boxShadow: theme.shadows[3],
    maxHeight: '240px',
    overflow: 'auto'
}));

export const StyledSuggestionButton = styled(MuiButton)(({ theme }) => ({
    width: '100%',
    padding: '4px 8px',
    justifyContent: 'flex-start',
    textTransform: 'none',
    color: theme.palette.text.primary,
    '&:hover': {
        backgroundColor: theme.palette.action.hover
    },
    '&:focus': {
        backgroundColor: theme.palette.action.hover,
        outline: 'none'
    }
}));

export const StyledDocumentsContainer = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '8px'
});

export const StyledDocumentsHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    marginBottom: '4px',
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight,
    color: theme.palette.text.primary
}));

export const StyledDocumentItem = styled(Box)({
    display: 'flex',
    alignItems: 'flex-start'
});

export const StyledDocumentLabel = styled('label')(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    color: theme.palette.text.secondary,
    marginLeft: '8px'
}));

export const StyledDocumentLink = styled(Link)(({ theme }) => ({
    color: theme.palette.text.headlinePrimary,
    textDecoration: 'underline',
    cursor: 'pointer',
    '&:hover': {
        color: theme.palette.text.secondary,
        textDecoration: 'underline',
        backgroundColor: 'transparent'
    },
    '&:visited': {
        color: theme.palette.text.headlinePrimary
    }
}));

export const StyledButtonsContainer = styled(Box)(() => ({
    display: 'flex',
    gap: '8px'
}));
