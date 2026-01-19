export const applyInterfaceMask = <T>(
    data: Record<string, unknown>,
    mask: Record<string, string | number | boolean>
): T => {
    for (const [key, value] of Object.entries(mask)) {
        const type = typeof value;
        if (type === 'function' || type === 'object'
            || !Object.prototype.hasOwnProperty.call(data, key)) {
            continue;
        }

        const proto = Object.getPrototypeOf(value);
        const dataValue = isNaN(Number(data[key])) ? data[key] : Number(data[key]);

        data[key] = proto.constructor(dataValue);
    }

    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    return data as T;
};
