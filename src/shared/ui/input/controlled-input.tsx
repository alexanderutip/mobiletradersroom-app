import { Controller, type Control, type FieldPath, type FieldValues, type RegisterOptions } from 'react-hook-form';

import { Input, type InputProps } from './index';

export interface ControlledInputProps<TFieldValues extends FieldValues> extends Omit<InputProps, 'value' | 'onChange' | 'onBlur' | 'error'> {
    name: FieldPath<TFieldValues>;
    control: Control<TFieldValues>;
    rules?: RegisterOptions<TFieldValues, FieldPath<TFieldValues>>;
}

export const ControlledInput = <TFieldValues extends FieldValues>({
    name,
    control,
    rules,
    ...inputProps
}: ControlledInputProps<TFieldValues>) => (
    <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field, fieldState }) => {
            const shouldShowError = fieldState.isTouched
                || fieldState.error?.type === 'manual'
                || fieldState.error?.type === 'server';

            return (
                <Input
                    {...inputProps}
                    {...field}
                    error={shouldShowError ? fieldState.error?.message : undefined}
                />
            );
        }}
    />
);
