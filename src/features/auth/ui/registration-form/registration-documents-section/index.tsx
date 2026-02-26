import { FormControlLabel, Checkbox } from '@mui/material';
import { useEffect } from 'react';

import { useDocumentsQuery } from 'entities/document';

import { useTranslation } from 'shared/lib/i18n';

import { useDocumentAgreements } from '../../../model/use-document-agreements';

import {
    StyledDocumentsContainer,
    StyledDocumentsHeader,
    StyledDocumentItem,
    StyledDocumentLabel,
    StyledDocumentLink
} from '../styled';

export interface RegistrationDocumentsSectionProps {
    onAgreementsValidityChange?: (valid: boolean) => void;
}

export const RegistrationDocumentsSection = ({
    onAgreementsValidityChange
}: RegistrationDocumentsSectionProps) => {
    const { t } = useTranslation();
    const { data: documents } = useDocumentsQuery();
    const { documentAgreements, handleDocumentToggle } = useDocumentAgreements(documents);

    useEffect(() => {
        const valid = documents
            ? documents.every((doc) => documentAgreements[doc.id] === true)
            : true;
        onAgreementsValidityChange?.(valid);
    }, [documents, documentAgreements, onAgreementsValidityChange]);

    if (!documents || documents.length === 0) {
        return null;
    }

    return (
        <StyledDocumentsContainer>
            <StyledDocumentsHeader>
                {t('auth.agreeWithDocuments')}
            </StyledDocumentsHeader>
            {documents.map((doc) => (
                <StyledDocumentItem key={doc.id}>
                    <FormControlLabel
                        control={(
                            <Checkbox
                                checked={documentAgreements[doc.id] || false}
                                onChange={() => handleDocumentToggle(doc.id)}
                            />
                        )}
                        label={(
                            <StyledDocumentLabel>
                                <StyledDocumentLink
                                    href={doc.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {doc.title}
                                </StyledDocumentLink>
                            </StyledDocumentLabel>
                        )}
                    />
                </StyledDocumentItem>
            ))}
        </StyledDocumentsContainer>
    );
};
