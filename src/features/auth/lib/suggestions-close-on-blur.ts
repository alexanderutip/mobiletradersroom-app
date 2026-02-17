export interface ContainerRef {
    current: HTMLElement | null;
}

export function shouldCloseSuggestions(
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
