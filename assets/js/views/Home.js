export default async function Home() {
    return `
    <section class="hero text-center" style="padding: 4rem 2rem;">
        <div class="pixel-border" style="background: var(--bg-panel); padding: 3rem; position: relative;">
            <p style="font-family: var(--font-heading); color: var(--accent-primary); margin-bottom: 1rem;">// SYSTEM_ONLINE</p>
            <h1>Hamza Hassan</h1>
            <p style="font-size: 1.5rem; margin-bottom: 2rem;">
                AI Engineer responsible for building and developing machine learning models.
            </p>
            
            <div style="font-family: monospace; white-space: pre; font-size: 0.6rem; color: var(--accent-hover); margin-bottom: 2rem; overflow-x: hidden;">
     .       .
     |\---/|
    /   |   \\
   |    |    |
    \   |   /
     |  |  |
     \__/__/
    (AI CORE)
            </div>

            <p style="max-width: 600px; margin: 0 auto 2rem auto;">
                Specializing in Deep Learning, Computer Vision, and highly scalable AI architectures. 
                Merging retro aesthetics with futuristic logic.
            </p>

            <div class="social-links">
                <a href="https://github.com/hamzahassan" target="_blank" class="pixel-btn">GITHUB</a>
                <a href="https://instagram.com" target="_blank" class="pixel-btn">INSTAGRAM</a>
                <a href="https://youtube.com" target="_blank" class="pixel-btn">YOUTUBE</a>
            </div>
        </div>
    </section>
    `;
}
