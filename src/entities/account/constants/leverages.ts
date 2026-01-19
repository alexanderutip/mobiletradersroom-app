// eslint-disable-next-line no-magic-numbers
export const LEVERAGES = [1, 5, 10, 33, 40, 50, 100, 200, 400, 500, 1000].map((value) => ({
    id: value,
    value: `1 : ${value}`
}));

export const DEFAULT_LEVERAGE = 100;
