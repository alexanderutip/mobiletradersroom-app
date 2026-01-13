import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { Input, type InputProps } from './index';

export interface ControlledInputProps<TFieldValues extends FieldValues> extends Omit<InputProps, 'value' | 'onChange' | 'onBlur' | 'error'> {
    name: FieldPath<TFieldValues>;
    control: Control<TFieldValues>;
}

export const ControlledInput = <TFieldValues extends FieldValues>({
    name,
    control,
    ...inputProps
}: ControlledInputProps<TFieldValues>) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
            <Input
                {...inputProps}
                {...field}
                error={fieldState.error?.message}
            />
        )}
    />
);
