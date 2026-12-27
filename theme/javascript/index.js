async function loadContent(elementId, filePath) {
    const response = await fetch(filePath);
    const content = await response.text();

    document.getElementById(elementId).innerHTML = content;
}

loadContent('header', 'content/header.html');
loadContent('projects', 'content/projects.html');
loadContent('footer', 'content/footer.html');