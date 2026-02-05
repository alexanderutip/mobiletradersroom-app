import { styled } from '@mui/material/styles';

export const StyledLogoContainer = styled('div')(() => ({
    display: 'inline-block',
    lineHeight: 0
}));

export const StyledLogoImage = styled('img', {
    shouldForwardProp: (prop) => prop !== '$maxHeight'
})<{ $maxHeight?: number }>(({ $maxHeight }) => ({
    display: 'block',
    width: 'auto',
    height: 'auto',
    ...($maxHeight !== undefined && { maxHeight: `${$maxHeight}px` })
}));
