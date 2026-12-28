export async function loadContent(elementId, filePath) {
    const response = await fetch(filePath);
    const content = await response.text();

    const element = document.getElementById(elementId);

    if (element) {
        element.innerHTML = content;
    }
}

export async function initSite() {
    await loadContent('header', 'theme/template/header.html');
    await loadContent('footer', 'theme/template/footer.html');

    const projectsElement = document.getElementById('projects');
    const projectId = new URLSearchParams(window.location.search).get('project');

    if (projectsElement && !projectId) {
        await loadContent('projects', 'theme/template/sections.html');
        await loadContent('project-cards', 'content/projects.html');
    }
}