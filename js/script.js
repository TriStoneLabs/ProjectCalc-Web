document.addEventListener("DOMContentLoaded", () => {
    updateCopyrightYear();
    markActiveNavigationLink();
    configureExternalLinks();
});
function updateCopyrightYear() {
    const yearElements = document.querySelectorAll("[data-current-year]");
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        element.textContent = currentYear.toString();
    });
}
function markActiveNavigationLink() {
    const currentPath = window.location.pathname;
    const currentFile = currentPath.split("/").pop() || "index.html";
    const navigationLinks = document.querySelectorAll("nav a[href]");
    navigationLinks.forEach(link => {
        const linkUrl = new URL(link.href, window.location.href);
        const linkFile = linkUrl.pathname.split("/").pop() || "index.html";
        link.classList.toggle("active", linkFile === currentFile);
    });
}
function configureExternalLinks() {
    const links = document.querySelectorAll("a[href]");
    links.forEach(link => {
        const url = new URL(link.href, window.location.href);
        if (url.origin === window.location.origin)
            return;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });
}
class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header>
                <div class="logo">
                    <h1>ProjectCalc</h1>
                    <span>by TriStone Labs</span>
                </div>
                <nav>
                    <a href="index.html">Home</a>
                    <a href="download.html">Download</a>
                    <a href="support.html">Support</a>
                    <a href="changelog.html">Changelog</a>
                </nav>
            </header>
        `;
    }
}
class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer>
                <hr>
                <nav class="footer-navigation">
                    <a href="impressum.html">Impressum</a>
                    <a href="privacy.html">Privacy</a>
                </nav>
                <p>ProjectCalc Beta 0.9.0<br>© <span data-current-year></span> TriStone Labs</p>
                <p class="trademark-notice">Microsoft, Windows and Microsoft Store are trademarks of the Microsoft group of companies. GitHub is a trademark of GitHub, Inc.</p>
            </footer>
        `;
    }
}
customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
document.addEventListener("DOMContentLoaded", () => {
    updateCopyrightYear();
    markActiveNavigationLink();
    configureExternalLinks();
});
function updateCopyrightYear() {
    const currentYear = new Date().getFullYear();
    document.querySelectorAll("[data-current-year]").forEach(element => {
        element.textContent = currentYear.toString();
    });
}
function markActiveNavigationLink() {
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav a[href]").forEach(link => {
        const linkFile = new URL(link.href, window.location.href).pathname.split("/").pop() || "index.html";
        link.classList.toggle("active", linkFile === currentFile);
    });
}
function configureExternalLinks() {
    document.querySelectorAll("a[href]").forEach(link => {
        const url = new URL(link.href, window.location.href);
        if (url.origin === window.location.origin)
            return;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });
}