const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
    const darkModeOn = document.body.classList.toggle("dark-theme");

    themeButton.textContent = darkModeOn ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", darkModeOn);
});