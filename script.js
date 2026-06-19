

const footerInfo = document.getElementById("footer-info");

if (footerInfo) {

    const currentYear = new Date().getFullYear();

    const lastModified = new Date(document.lastModified);

    footerInfo.innerHTML =
        `&copy; ${currentYear} Luvme Hair By Queen |
        Last Modified: ${lastModified.toDateString()}
        <br>
        Powered by Luvme Web Hosting`;
}