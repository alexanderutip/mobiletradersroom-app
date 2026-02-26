import { Controller, type Control, type FieldPath, type FieldValues, type RegisterOptions } from 'react-hook-form';

import { useTranslation } from 'shared/lib/i18n';

import { Input, type InputProps } from './index';

export interface ControlledInputProps<TFieldValues extends FieldValues> extends Omit<InputProps, 'value' | 'onBlur' | 'error'> {
    name: FieldPath<TFieldValues>;
    control: Control<TFieldValues>;
    rules?: RegisterOptions<TFieldValues, FieldPath<TFieldValues>>;
    showErrorText?: boolean;
    showErrorOnlyForServer?: boolean;
    showErrorTextOnlyForValidation?: boolean;
    onChangeAfter?: () => void;
}

export const ControlledInput = <TFieldValues extends FieldValues>({
    name,
    control,
    rules,
    showErrorText = true,
    showErrorOnlyForServer = false,
    showErrorTextOnlyForValidation = false,
    onChangeAfter,
    onChange: inputOnChange,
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
                const isServerOrManualError = fieldState.error?.type === 'manual' || fieldState.error?.type === 'server';
                const shouldShowError = showErrorOnlyForServer
                    ? isServerOrManualError
                    : (fieldState.isDirty
                        || fieldState.isTouched
                        || isServerOrManualError
                        || (Boolean(fieldState.error) && hasValue));
                const rawMessage = fieldState.error?.message;
                const errorMessage = rawMessage ? t(rawMessage) : undefined;
                let error: string | undefined = '';

                if (!shouldShowError) {
                    error = undefined;
                } else if (showErrorTextOnlyForValidation && isServerOrManualError) {
                    error = '';
                } else if (showErrorText) {
                    error = errorMessage;
                }

                const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                    field.onChange(e);
                    inputOnChange?.(e);
                    onChangeAfter?.();
                };

                return (
                    <Input
                        {...inputProps}
                        {...field}
                        onChange={handleChange}
                        error={error}
                    />
                );
            }}
        />
    );
};
