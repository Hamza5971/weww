export default async function Projects() {
    try {
        const response = await fetch('./assets/data/projects.json');
        const projects = await response.json();

        // Generate HTML for each project
        const projectsHtml = projects.map(project => `
            <a href="#/project/${project.id}" class="pixel-border project-card" style="text-decoration: none; color: inherit;">
                <div class="project-thumbnail">
                    <!-- If real image exists use it, else use a colored placeholder -->
                    ${project.thumbnail && !project.thumbnail.includes('placeholder')
                ? `<img src="${project.thumbnail}" alt="${project.title}" style="width:100%; height:100%; object-fit:cover;">`
                : `<div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:var(--accent-hover); color:var(--bg-color); font-family:var(--font-heading);">IMG_MISSING</div>`
            }
                </div>
                <div class="project-content">
                    <h3 style="margin-bottom: 0.5rem;">${project.title}</h3>
                    <p style="font-size: 1rem; margin-bottom: 1rem;">${project.shortDescription}</p>
                    <div class="flex-wrap">
                        ${project.tags.map(tag => `<span class="pixel-tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </a>
        `).join('');

        return `
        <section>
            <h2 class="text-center" style="margin-top: 2rem;">> SELECTED_PROJECTS</h2>
            <div class="projects-grid">
                ${projectsHtml}
            </div>
        </section>
        `;
    } catch (error) {
        console.error('Failed to load projects:', error);
        return `
            <section class="text-center" style="padding: 4rem;">
                <h2 style="color: red;">ERROR: DATA_CORRUPTED</h2>
                <p>Unable to fetch project archives.</p>
                <button onclick="location.reload()" class="pixel-btn">RETRY CONNECTION</button>
            </section>
        `;
    }
}
