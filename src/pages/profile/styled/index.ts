import {
    Box,
    IconButton,
    FormControl as MuiFormControl,
    InputLabel as MuiInputLabel,
    MenuItem as MuiMenuItem,
    Select as MuiSelect
} from '@mui/material';
import { styled } from '@mui/material/styles';

const AVATAR_SIZE = 64;
const PERSONAL_DATA_AVATAR_SIZE = 96;
const BORDER_TRANSITION_MS = 150;
const CAMERA_BUTTON_SPACING_UNITS = 6;
const CAMERA_ICON_FONT_SIZE_UNITS = 3.5;

export const StyledInfoBlock = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.gap.two),
    padding: theme.spacing(theme.custom.spacing.content.padding),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`
}));

export const StyledAvatar = styled('img')(() => ({
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: '50%',
    objectFit: 'cover',
    flexShrink: 0
}));

export const StyledAvatarPlaceholder = styled(Box)(({ theme }) => {
    const { cta } = theme.palette.buttons;

    return {
        width: AVATAR_SIZE,
        height: AVATAR_SIZE,
        borderRadius: '50%',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: cta.background,
        color: cta.text
    };
});

export const StyledActions = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.form.gap),
    marginTop: theme.spacing(theme.custom.spacing.gapLarge)
}));

export const StyledPersonalDataForm = styled('form')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.gap.four),
    marginTop: theme.spacing(theme.custom.spacing.layout.headerToContentGap)
}));

export const StyledAvatarBlock = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    marginBottom: theme.spacing(theme.custom.spacing.form.marginMedium)
}));

export const StyledAvatarWrapper = styled(Box)(() => ({
    position: 'relative',
    width: PERSONAL_DATA_AVATAR_SIZE,
    height: PERSONAL_DATA_AVATAR_SIZE
}));

export const StyledAvatarImage = styled('img')(() => ({
    width: PERSONAL_DATA_AVATAR_SIZE,
    height: PERSONAL_DATA_AVATAR_SIZE,
    borderRadius: '50%',
    objectFit: 'cover'
}));

export const StyledAvatarPlaceholderLarge = styled(Box)(({ theme }) => ({
    width: PERSONAL_DATA_AVATAR_SIZE,
    height: PERSONAL_DATA_AVATAR_SIZE,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
    color: theme.palette.text.secondary,
    fontSize: theme.typography.body2.fontSize
}));

export const StyledCameraButton = styled(IconButton)(({ theme }) => ({
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: theme.spacing(CAMERA_BUTTON_SPACING_UNITS),
    height: theme.spacing(CAMERA_BUTTON_SPACING_UNITS),
    backgroundColor: theme.palette.input.iconBackground,
    color: theme.palette.input.iconColor,
    '&:hover': {
        backgroundColor: theme.palette.input.iconBackground
    },
    '& svg': {
        fontSize: theme.spacing(CAMERA_ICON_FONT_SIZE_UNITS)
    }
}));

export const StyledFormControl = styled(MuiFormControl)(({ theme }) => {
    const { paddingX: px, paddingXWithIcon: pxIcon } = theme.custom.spacing.input;
    const paddingYSelect = theme.custom.spacing.gap.two;

    return {
        width: '100%',
        '& .MuiOutlinedInput-root': {
            width: '100%',
            boxSizing: 'border-box',
            borderRadius: theme.shape.borderRadius,
            backgroundColor: theme.palette.input.fill,
            padding: theme.spacing(paddingYSelect, px),
            paddingRight: theme.spacing(pxIcon),
            '& .MuiSelect-select': {
                color: theme.palette.text.primary,
                padding: 0
            },
            '& fieldset': {
                borderColor: theme.palette.input.stroke,
                transition: `border-color ${BORDER_TRANSITION_MS}ms ease`
            },
            '&:hover fieldset': {
                borderColor: theme.palette.input.stroke
            },
            '&.Mui-focused fieldset': {
                borderColor: theme.palette.input.stroke
            }
        },
        '& .MuiInputLabel-root': {
            fontSize: theme.typography.body2.fontSize,
            fontWeight: theme.typography.body2.fontWeight,
            color: theme.palette.text.secondary
        },
        '& .MuiSvgIcon-root': {
            color: theme.palette.text.secondary
        }
    };
});

export const StyledInputLabel = styled(MuiInputLabel)(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    color: theme.palette.text.secondary,
    '&.Mui-focused': {
        color: theme.palette.text.secondary
    }
}));

export const StyledSelect = styled(MuiSelect)(({ theme }) => ({
    color: theme.palette.text.primary,
    '& .MuiTouchRipple-root': {
        display: 'none'
    }
}));

export const StyledMenuItem = styled(MuiMenuItem)(({ theme }) => ({
    paddingTop: theme.spacing(theme.custom.spacing.list.paddingVertical),
    paddingBottom: theme.spacing(theme.custom.spacing.list.paddingVertical),
    paddingLeft: theme.spacing(theme.custom.spacing.list.paddingHorizontal),
    paddingRight: theme.spacing(theme.custom.spacing.list.paddingHorizontal),
    color: theme.palette.text.primary,
    '&.Mui-selected': {
        backgroundColor: theme.palette.selector.active.background,
        color: theme.palette.selector.active.color,
        '&.Mui-focusVisible': {
            backgroundColor: theme.palette.selector.active.background
        }
    }
}));
