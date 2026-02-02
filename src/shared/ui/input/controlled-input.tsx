import { Controller, type Control, type FieldPath, type FieldValues, type RegisterOptions } from 'react-hook-form';

import { useTranslation } from 'shared/lib/i18n';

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
}: ControlledInputProps<TFieldValues>) => {
    const { t } = useTranslation();

    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field, fieldState }) => {
                const hasValue = field.value !== undefined && field.value !== null && String(field.value).trim() !== '';
                const shouldShowError = fieldState.isDirty
                    || fieldState.isTouched
                    || fieldState.error?.type === 'manual'
                    || fieldState.error?.type === 'server'
                    || (Boolean(fieldState.error) && hasValue);
                const rawMessage = fieldState.error?.message;
                const errorMessage = rawMessage ? t(rawMessage) : undefined;

                return (
                    <Input
                        {...inputProps}
                        {...field}
                        error={shouldShowError ? errorMessage : undefined}
                    />
                );
            }}
        />
    );
};
