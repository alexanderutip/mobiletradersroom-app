export const SUGGESTIONS_CONTAINER_DATA_ATTR = 'data-suggestions-container';

export const GAP_TINY_PX = 4;
export const AUTH_FORM_MAX_WIDTH_PX = 448;
export const OPACITY_HOVER = 0.8;

export const DEFAULT_SPACING = {
    gapSmall: 2,
    gapLarge: 4,
    screen: { indent: 4 },
    content: { padding: 4 },
    layout: { headerToContentGap: 2 },
    gap: { half: 0.5, one: 1, two: 2, three: 3, four: 4 },
    button: { paddingY: 1.5, paddingX: 3 },
    input: {
        paddingY: 0.5,
        paddingX: 1.5,
        paddingXWithIcon: 4,
        labelMarginBottom: 0.5,
        errorMarginTop: 0.5
    },
    footer: { paddingY: 4 },
    link: { marginBottom: 2 },
    container: { gap: 4 },
    title: { marginBottom: 1 },
    page: { bottomOffset: 4, bottomOffsetWithMenu: 19.5 },
    list: { paddingVertical: 2, paddingHorizontal: 4 },
    form: {
        gap: 2,
        marginSmall: 1,
        marginMedium: 2,
        suggestionsOffsetTop: 0.5,
        suggestionsMaxHeight: 60,
        suggestionItemPaddingY: 1,
        suggestionItemPaddingX: 2
    }
} as const;
