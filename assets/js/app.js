import Router from './router.js';
import Home from './views/Home.js';
import Projects from './views/Projects.js';
import Admin from './views/Admin.js';

// Define Routes
const routes = [
    { path: '#/', view: Home },
    { path: '#/projects', view: Projects },
    { path: '#/admin', view: Admin },
    // Route for generic project details
    {
        path: '#/project/:id', view: async (params) => {
            // Dynamic import to avoid circular dependency or huge bundle if not needed? 
            // Actually, we can just create a ProjectDetail view.
            // For now, let's keep it simple and import it dynamically or statically.
            // We haven't created ProjectDetail.js yet. Let's create a placeholder inline or fetch it.
            const { default: ProjectDetail } = await import('./views/ProjectDetail.js');
            return ProjectDetail(params);
        }
    }
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Init Router
    const router = new Router(routes);

    // Theme Toggle Logic
    const toggleBtn = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Set initial theme
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && prefersDark)) {
        document.body.setAttribute('data-theme', 'dark');
        toggleBtn.textContent = '☀';
    } else {
        document.body.setAttribute('data-theme', 'light');
        toggleBtn.textContent = '☾';
    }

    toggleBtn.addEventListener('click', () => {
        const current = document.body.getAttribute('data-theme');
        if (current === 'light') {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            toggleBtn.textContent = '☀';
        } else {
            document.body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            toggleBtn.textContent = '☾';
        }
    });
});
