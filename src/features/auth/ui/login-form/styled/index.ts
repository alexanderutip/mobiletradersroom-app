import { styled } from '@mui/material/styles';

const LOGO_CONTAINER_PADDING_X_PX = 80;
const LOGO_CONTAINER_HEIGHT_PX = 140;

export const StyledForm = styled('form')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.form.gap),
    '& > button': {
        marginTop: theme.spacing(theme.custom.spacing.form.gap)
    }
}));

/** Контейнер логотипа: ширина страницы, боковые отступы 80px, блок с картинкой по центру */
export const StyledLoginLogoContainer = styled('div')(() => ({
    width: '100%',
    boxSizing: 'border-box',
    padding: `0 ${LOGO_CONTAINER_PADDING_X_PX}px`,
    height: LOGO_CONTAINER_HEIGHT_PX,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
}));

/** Внутренний блок: центрирование логотипа, ограничение по размеру */
export const StyledLoginLogoBlock = styled('div')(() => ({
    width: '100%',
    height: '100%',
    minHeight: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
}));

/**
 * Изображение логотипа:
 * - меньше контейнера: 100% размер, пропорции, по центру
 * - больше по высоте/ширине/обоим: масштабирование по fit, без обрезки, по центру
 */
export const StyledLoginLogoImage = styled('img')(() => ({
    display: 'block',
    maxWidth: '100%',
    maxHeight: '100%',
    width: 'auto',
    height: 'auto',
    objectFit: 'contain'
}));
