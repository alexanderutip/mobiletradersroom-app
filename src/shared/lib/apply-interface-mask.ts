import type { InterfaceMask } from './apply-interface-mask-types';

export const applyInterfaceMask = <T>(
    data: unknown,
    mask: InterfaceMask<T>
): T => {
    if (typeof data !== 'object' || data === null) {
        throw new Error('Data must be an object');
    }

    const result: Record<string, unknown> = { ...data };

    for (const [key, value] of Object.entries(mask)) {
        if (!(key in result)) {
            continue;
        }

        const valueType = typeof value;

        if (valueType === 'function' || valueType === 'object') {
            continue;
        }

        const proto = Object.getPrototypeOf(value);
        const rawValue = result[key];
        const dataValue = isNaN(Number(rawValue)) ? rawValue : Number(rawValue);
        result[key] = proto.constructor(dataValue);
    }

    // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
    return result as T;
};
