export interface ContainerRef {
    current: HTMLElement | null;
}

/**
 * Определяет, нужно ли закрыть список подсказок после blur.
 * Закрываем, если фокус ушёл за пределы контейнера и не перешёл на элемент внутри него.
 */
export function shouldCloseSuggestionsAfterBlur(
    containerRef: ContainerRef,
    relatedTarget: EventTarget | null,
    suggestionsSelector: string
): boolean {
    const focusInSuggestions = document.activeElement?.closest(suggestionsSelector);
    const focusInContainer = containerRef.current?.contains(document.activeElement);
    const focusMovedInsideContainer = relatedTarget instanceof Node
        && containerRef.current?.contains(relatedTarget);

    return !focusInSuggestions && !focusInContainer && !focusMovedInsideContainer;
}
