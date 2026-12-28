export async function initProjectPage() {
    const projectId = new URLSearchParams(window.location.search).get('project');

    if (!projectId) {
        return;
    }

    const projectContentElement = document.getElementById('projects');

    if (!projectContentElement) {
        return;
    }

    if (!/^[a-z0-9-]+$/.test(projectId)) {
        projectContentElement.innerHTML = '<h1>Project not found</h1>';
        return;
    }

    const response = await fetch(`content/pages/${projectId}.html`);

    if (!response.ok) {
        projectContentElement.innerHTML = '<h1>Project not found</h1>';
        return;
    }

    projectContentElement.innerHTML = await response.text();

    const title = projectContentElement.querySelector('[data-project-title]')?.textContent;

    if (title) {
        document.title = `${title} - zttlhsz`;
    }
}
