export type MaskValue = number | string | boolean | (new (value?: unknown) => unknown);

export type InterfaceMask<T> = {
    [K in keyof T]?: MaskValue;
};
