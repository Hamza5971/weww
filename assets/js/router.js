export default class Router {
    constructor(routes) {
        this.routes = routes;
        this.appContainer = document.querySelector('#main-content');
        this.init();
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
    }

    async handleRoute() {
        const hash = window.location.hash || '#/';

        // Match route
        let match = this.routes.find(route => {
            if (route.path === hash) return true;
            // Simple param matching for /project/:id style (basic implementation)
            if (route.path.includes(':')) {
                const routeParts = route.path.split('/');
                const hashParts = hash.split('/');
                if (routeParts.length !== hashParts.length) return false;

                return routeParts.every((part, i) => {
                    return part.startsWith(':') || part === hashParts[i];
                });
            }
            return false;
        });

        if (!match) {
            match = this.routes.find(r => r.path === '#/404') || { view: () => '<h1>404 - Level Not Found</h1>' };
        }

        // Extract params if needed
        const params = this.getParams(match.path, hash);

        // Transition Out
        this.appContainer.style.opacity = '0';

        setTimeout(async () => {
            // Render view
            this.appContainer.innerHTML = await match.view(params);
            // Scroll to top
            window.scrollTo(0, 0);

            // Transition In
            this.appContainer.style.opacity = '1';
        }, 200);

        this.updateActiveLink(hash);
    }

    getParams(routePath, hash) {
        const params = {};
        const routeParts = routePath.split('/');
        const hashParts = hash.split('/');

        routeParts.forEach((part, i) => {
            if (part.startsWith(':')) {
                const key = part.slice(1);
                params[key] = hashParts[i];
            }
        });
        return params;
    }

    updateActiveLink(hash) {
        document.querySelectorAll('nav a').forEach(link => {
            const href = link.getAttribute('href');
            if (href === hash || (hash.includes(href) && href !== '#/')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
}
