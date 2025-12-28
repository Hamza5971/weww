export default async function Admin() {
    // 1. Initial Render (Login State)
    const renderLogin = () => `
    <section class="admin-panel pixel-border" style="padding: 2rem; max-width: 600px; margin: 4rem auto;">
        <h2 class="text-center">> ADMIN ACCESS</h2>
        <div id="admin-auth">
            <p class="mb-2 text-center">SECURE TERMINAL. IDENTIFY YOURSELF.</p>
            <input type="password" id="admin-pass" class="pixel-input" placeholder="PASSWORD" />
            <button id="admin-login-btn" class="pixel-btn" style="width: 100%; margin: 0;">AUTHENTICATE</button>
            <p id="login-error" style="color: red; display: none; margin-top: 10px; text-align: center;">ACCESS DENIED</p>
        </div>
    </section>
    `;

    // 2. Dashboard Render
    const renderDashboard = (projects) => `
    <section class="container">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <h2>> PROJECT_DATABASE</h2>
            <div>
                <button id="add-project-btn" class="pixel-btn" style="background: var(--text-primary); color: white;">+ NEW_ENTRY</button>
                <button id="download-json-btn" class="pixel-btn" style="background: green; color: white;">DOWNLOAD JSON</button>
                <button id="logout-btn" class="pixel-btn" style="background: red;">LOGOUT</button>
            </div>
        </div>

        <div id="admin-project-list" style="display: grid; gap: 1rem;">
            ${projects.map(p => `
                <div class="pixel-border" style="padding: 1rem; display: flex; justify-content: space-between; align-items: center; background: var(--bg-color);">
                    <div>
                        <strong>${p.title}</strong> <span style="font-size: 0.8rem; opacity: 0.7;">(${p.id})</span>
                    </div>
                    <div>
                        <button class="pixel-btn edit-btn" data-id="${p.id}" style="font-size: 0.7rem; padding: 5px 10px;">EDIT</button>
                        <button class="pixel-btn delete-btn" data-id="${p.id}" style="font-size: 0.7rem; padding: 5px 10px; background: var(--accent-primary);">DEL</button>
                    </div>
                </div>
            `).join('')}
        </div>

        <!-- Modal for Editing/Adding -->
        <dialog id="project-modal" class="pixel-border" style="padding: 0; border: none; background: transparent; width: 100%; max-width: 800px; margin: auto;">
            <div class="pixel-border" style="background: var(--bg-panel); padding: 2rem; position: relative;">
                <h3 id="modal-title">> EDIT ENTRY</h3>
                <form id="project-form" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div style="grid-column: 1 / -1;">
                        <label>ID (Unique)</label>
                        <input type="text" name="id" class="pixel-input" required />
                    </div>
                    
                    <div style="grid-column: 1 / -1;">
                        <label>Title</label>
                        <input type="text" name="title" class="pixel-input" required />
                    </div>

                    <div style="grid-column: 1 / -1;">
                        <label>Short Description</label>
                        <input type="text" name="shortDescription" class="pixel-input" />
                    </div>

                    <div style="grid-column: 1 / -1;">
                        <label>Full Description (Overview)</label>
                        <textarea name="fullDescription" class="pixel-input" rows="4" style="height: auto;"></textarea>
                    </div>
                    
                    <!-- Advanced fields -->
                    <div>
                        <label>Thumbnail URL</label>
                        <input type="text" name="thumbnail" class="pixel-input" />
                    </div>
                    <div>
                        <label>Tags (comma sep)</label>
                        <input type="text" name="tags" class="pixel-input" />
                    </div>
                    <div>
                        <label>Github Link</label>
                        <input type="text" name="githubLink" class="pixel-input" />
                    </div>
                    <div>
                        <label>Demo Link</label>
                        <input type="text" name="demoLink" class="pixel-input" />
                    </div>

                    <div style="grid-column: 1 / -1; display: flex; justify-content: flex-end; gap: 10px; margin-top: 1rem;">
                        <button type="button" id="cancel-modal-btn" class="pixel-btn" style="background: gray;">CANCEL</button>
                        <button type="submit" class="pixel-btn">SAVE_CHANGES</button>
                    </div>
                </form>
            </div>
        </dialog>
    </section>
    `;

    // Wait for DOM
    setTimeout(() => {
        const container = document.querySelector('#main-content'); // We need to hook into the rendered container
        if (!container) return;

        // AUTH LOGIC
        // We check if we are already logged in (sessionStorage)
        if (sessionStorage.getItem('admin_auth') === 'true') {
            initDashboard();
        } else {
            // Setup Login Listeners
            const loginBtn = document.getElementById('admin-login-btn');
            const passInput = document.getElementById('admin-pass');

            if (loginBtn) {
                loginBtn.onclick = () => {
                    if (passInput.value === 'admin123') { // Simple client-side check
                        sessionStorage.setItem('admin_auth', 'true');
                        initDashboard();
                    } else {
                        document.getElementById('login-error').style.display = 'block';
                    }
                };
            }
        }
    }, 0);

    // Initial Render Return
    // If logged in, we might flash login screen briefly, but initDashboard will overwrite.
    return renderLogin();

    // --- Helpers ---

    async function initDashboard() {
        const container = document.querySelector('#main-content');

        // 1. Fetch Current Data
        let projects = [];
        try {
            const res = await fetch('./assets/data/projects.json');
            projects = await res.json();
        } catch (e) {
            console.log("New setup or error fetch", e);
        }

        // 2. Render Dashboard
        container.innerHTML = renderDashboard(projects);

        // 3. Attach Listeners
        attachDashboardListeners(projects);
    }

    function attachDashboardListeners(projects) {
        // Logout
        document.getElementById('logout-btn').onclick = () => {
            sessionStorage.removeItem('admin_auth');
            location.reload();
        };

        // Download JSON
        document.getElementById('download-json-btn').onclick = () => {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(projects, null, 2));
            const downloadAnchorNode = document.createElement('a');
            downloadAnchorNode.setAttribute("href", dataStr);
            downloadAnchorNode.setAttribute("download", "projects.json");
            document.body.appendChild(downloadAnchorNode);
            downloadAnchorNode.click();
            downloadAnchorNode.remove();
        };

        // Add New
        const modal = document.getElementById('project-modal');
        const form = document.getElementById('project-form');

        document.getElementById('add-project-btn').onclick = () => {
            form.reset();
            document.getElementById('modal-title').textContent = '> NEW ENTRY';
            // hidden ID field handling if needed, or just let user type it
            modal.showModal();
        };

        document.getElementById('cancel-modal-btn').onclick = () => modal.close();

        // Edit Existing
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.onclick = (e) => {
                const id = e.target.dataset.id;
                const p = projects.find(proj => proj.id === id);
                if (p) {
                    populateForm(form, p);
                    modal.showModal();
                }
            };
        });

        // Delete
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.onclick = (e) => {
                const id = e.target.dataset.id;
                if (confirm('DELETE DATA BLOCK? THIS ACTION IS IRREVERSIBLE.')) {
                    projects = projects.filter(p => p.id !== id);
                    initDashboard(); // Re-render
                }
            };
        });

        // Save (Submit)
        form.onsubmit = (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const newObj = {
                id: formData.get('id'),
                title: formData.get('title'),
                shortDescription: formData.get('shortDescription'),
                fullDescription: formData.get('fullDescription'),
                thumbnail: formData.get('thumbnail'),
                tags: formData.get('tags').split(',').map(s => s.trim()).filter(Boolean),
                links: {
                    github: formData.get('githubLink'),
                    demo: formData.get('demoLink')
                },
                images: [] // images handling omitted for simplicity
            };

            // Check if exists (Update) or New
            const existingIndex = projects.findIndex(p => p.id === newObj.id);
            if (existingIndex >= 0) {
                // Merge to keep other fields like images if we didn't edit them
                projects[existingIndex] = { ...projects[existingIndex], ...newObj };
            } else {
                projects.push(newObj);
            }

            modal.close();
            initDashboard(); // Re-render
            alert('LOCAL MEMORY UPDATED. REMEMBER TO DOWNLOAD JSON.');
        };
    }

    function populateForm(form, p) {
        document.getElementById('modal-title').textContent = '> EDIT ENTRY: ' + p.id;
        form.elements['id'].value = p.id;
        // form.elements['id'].readOnly = true; // Maybe allow ID edit? Risky.
        form.elements['title'].value = p.title;
        form.elements['shortDescription'].value = p.shortDescription || '';
        form.elements['fullDescription'].value = p.fullDescription || '';
        form.elements['thumbnail'].value = p.thumbnail || '';
        form.elements['tags'].value = p.tags ? p.tags.join(', ') : '';
        form.elements['githubLink'].value = p.links?.github || '';
        form.elements['demoLink'].value = p.links?.demo || '';
    }
}
