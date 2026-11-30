function active(activeHash: string) {
    if (activeHash) {
        const activeElement = document.getElementById(activeHash)

        activeElement?.focus()
    }
}

function unselected(): void {
    location.hash = ""
}

function selected(selectItem: string): void {
    location.hash = selectItem
}

export {
    active,
    unselected,
    selected,
}

export default {
    active,
    unselected,
    selected,
}
