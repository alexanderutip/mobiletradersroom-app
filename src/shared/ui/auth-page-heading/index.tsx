import type { ReactNode } from 'react';

import {
    StyledAuthPageHeadingRoot,
    StyledAuthPageHeadingTitle,
    StyledAuthPageHeadingDescription
} from './styled';

interface AuthPageHeadingProps {
    title: ReactNode;
    description?: ReactNode | null;
}

/** Заголовок и описание страницы модуля авторизации: по ширине формы, выравнивание по левому краю */
export const AuthPageHeading = ({ title, description }: AuthPageHeadingProps) => (
    <StyledAuthPageHeadingRoot>
        <StyledAuthPageHeadingTitle>{title}</StyledAuthPageHeadingTitle>
        {description !== null && description !== '' && (
            <StyledAuthPageHeadingDescription>{description}</StyledAuthPageHeadingDescription>
        )}
    </StyledAuthPageHeadingRoot>
);
