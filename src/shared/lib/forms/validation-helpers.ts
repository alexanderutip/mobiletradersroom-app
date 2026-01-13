import { z } from 'zod';

export const emailSchema = (message?: string) =>
    z
        .string()
        .min(1, message || 'Email обязателен')
        .email(message || 'Некорректный email');

export const passwordSchema = (minLength = 6, message?: string) =>
    z
        .string()
        .min(minLength, message || `Пароль должен содержать минимум ${minLength} символов`);

export const requiredSchema = (message?: string) =>
    z.string().min(1, message || 'Это поле обязательно для заполнения');

export const phoneSchema = (message?: string) =>
    z
        .string()
        .min(1, message || 'Телефон обязателен')
        .regex(/^\+?[1-9]\d{1,14}$/, message || 'Некорректный формат телефона');

export const minLengthSchema = (minLength: number, message?: string) =>
    z
        .string()
        .min(minLength, message || `Минимальная длина: ${minLength} символов`);

export const maxLengthSchema = (maxLength: number, message?: string) =>
    z
        .string()
        .max(maxLength, message || `Максимальная длина: ${maxLength} символов`);

export const lengthRangeSchema = (minLength: number, maxLength: number, message?: string) =>
    z
        .string()
        .min(minLength, message || `Длина должна быть от ${minLength} до ${maxLength} символов`)
        .max(maxLength, message || `Длина должна быть от ${minLength} до ${maxLength} символов`);
