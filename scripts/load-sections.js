const sections = [
    { id: 'hero-section', src: 'scripts/hero.html' },
    { id: 'menu-section', src: 'scripts/menu.html' },
    { id: 'about-section', src: 'about.html' },
    { id: 'contact-section', src: 'contact.html' },
    { id: 'footer-section', src: 'scripts/footer.html' },
];

async function loadSection(containerId, src) {
    const container = document.getElementById(containerId);
    if (!container) return;

    try {
        const response = await fetch(src);
        if (!response.ok) throw new Error(`Failed to load ${src}`);
        container.innerHTML = await response.text();
    } catch (error) {
        console.error(error);
        container.innerHTML = '<p>Section failed to load.</p>';
    }
}

async function loadAllSections() {
    await Promise.all(sections.map(section => loadSection(section.id, section.src)));
    initProductDetailFlow();
}

function initProductDetailFlow() {
    document.addEventListener('click', event => {
        const detailsButton = event.target.closest('.details-button');
        if (detailsButton) {
            event.preventDefault();
            navigateToProduct(detailsButton.dataset);
            return;
        }
    });
}

function navigateToProduct(data) {
    const params = new URLSearchParams({
        name: data.name || 'Unknown Product',
        desc: data.desc || '',
        amount: data.amount || '0',
        img: data.img || '',
    });
    
    window.location.href = `product.html?${params.toString()}`;
}

window.addEventListener('DOMContentLoaded', loadAllSections);
