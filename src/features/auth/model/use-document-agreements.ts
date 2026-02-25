import { useEffect, useState } from 'react';

import type { Document } from 'entities/document';

export function useDocumentAgreements(documents: Array<Document> | undefined) {
    const [documentAgreements, setDocumentAgreements] = useState<Record<string, boolean>>({});

    useEffect(() => {
        if (documents) {
            const initial: Record<string, boolean> = {};
            documents.forEach((doc) => {
                initial[doc.id] = false;
            });
            setDocumentAgreements(initial);
        }
    }, [documents]);

    const handleDocumentToggle = (docId: string) => {
        setDocumentAgreements((prev) => ({
            ...prev,
            [docId]: !prev[docId]
        }));
    };

    return {
        documentAgreements,
        handleDocumentToggle
    };
}
