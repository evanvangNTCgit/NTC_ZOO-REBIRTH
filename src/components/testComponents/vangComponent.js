export const vangText = (text) => {
    const container = document.createElement('div');

    const p = document.createElement('p');
    p.textContent = text;

    container.appendChild(p);

    return container;
}