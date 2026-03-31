document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.profile-link');

    profileLinks.forEach((link) => {
        link.addEventListener('click', () => {
            const profileName = link.querySelector('figcaption')?.textContent?.trim();
            const profileImage = link.querySelector('img')?.src;

            if (profileName) {
                localStorage.setItem('perfilAtivoNome', profileName);
            }

            if (profileImage) {
                localStorage.setItem('perfilAtivoImagem', profileImage);
            }
        });
    });
});
