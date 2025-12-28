export default async function ProjectDetail(params) {
    const { id } = params;

    try {
        const response = await fetch('./assets/data/projects.json');
        const projects = await response.json();
        const project = projects.find(p => p.id === id);

        if (!project) {
            return `
            <section class="text-center" style="padding: 4rem;">
                <h1 style="color: red;">ERROR 404</h1>
                <p>PROJECT_FILE_NOT_FOUND</p>
                <a href="#/projects" class="pixel-btn">< BACK TO LIST</a>
            </section>
            `;
        }

        return `
        <section class="project-detail">
            <a href="#/projects" class="pixel-btn mb-2" style="display:inline-block; margin-left:0;">< BACK_TO_MISSIONS</a>
            
            <div class="pixel-border" style="background: var(--bg-panel); padding: 0;">
                
                <!-- Header / Hero -->
                <div style="background: var(--accent-primary); color: var(--bg-color); padding: 2rem; text-align: center; border-bottom: 4px solid var(--border-dark);">
                    <h1 style="margin-bottom: 0.5rem; text-shadow: 4px 4px 0px var(--border-dark);">${project.title}</h1>
                    <p style="font-family: var(--font-body); opacity: 0.9;">${project.shortDescription}</p>
                </div>

                <div style="padding: 2rem;">
                    
                    <!-- Meta Data -->
                    <div style="margin-bottom: 2rem; border-bottom: 2px dashed var(--border-light); padding-bottom: 2rem;">
                        <div class="flex-wrap" style="margin-bottom: 1rem;">
                            ${project.tags.map(tag => `<span class="pixel-tag" style="background: var(--bg-color);">${tag}</span>`).join('')}
                        </div>
                        <div class="social-links">
                            ${project.links.github ? `<a href="${project.links.github}" target="_blank" class="pixel-btn" style="margin-left:0;">GITHUBREPO</a>` : ''}
                            ${project.links.demo ? `<a href="${project.links.demo}" target="_blank" class="pixel-btn">LIVE_DEMO</a>` : ''}
                        </div>
                    </div>

                    <!-- Content Grid -->
                    <div style="display: grid; grid-template-columns: 1fr; gap: 2rem;">
                        
                        <!-- Main Description -->
                        <div class="pixel-box" style="padding: 1.5rem; background: var(--bg-color); border: 2px solid var(--border-light); box-shadow: none;">
                            <h3 style="color: var(--accent-primary);">> OVERVIEW</h3>
                            <p>${project.fullDescription || 'No detailed description available.'}</p>
                        </div>

                        <!-- Problem/Solution (Placeholder logic if fields existed, using generic for now) -->
                        ${project.problem ? `
                        <div class="pixel-box" style="padding: 1.5rem; background: var(--bg-color); border: 2px solid var(--border-light); box-shadow: none;">
                            <h3 style="color: var(--accent-primary);">> THE_CHALLENGE</h3>
                            <p>${project.problem}</p>
                        </div>` : ''}

                        ${project.solution ? `
                        <div class="pixel-box" style="padding: 1.5rem; background: var(--bg-color); border: 2px solid var(--border-light); box-shadow: none;">
                            <h3 style="color: var(--accent-primary);">> THE_SOLUTION</h3>
                            <p>${project.solution}</p>
                        </div>` : ''}

                    </div>

                    <!-- Gallery (Mockup) -->
                    ${project.images && project.images.length > 0 ? `
                    <div style="margin-top: 2rem;">
                        <h3>> VISUAL_LOGS</h3>
                        <div style="display: flex; gap: 1rem; overflow-x: auto; padding-bottom: 1rem;">
                            ${project.images.map(img => `
                                <img src="${img}" style="height: 200px; border: 4px solid var(--border-dark);">
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}

                </div>
            </div>
        </section>
        `;

    } catch (e) {
        console.error(e);
        return `<p>Error loading project details.</p>`;
    }
}
