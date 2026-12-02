const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
    const darkModeOn = document.body.classList.toggle("dark-theme");

    if (darkModeOn) {
        themeButton.textContent = "Light mode";
    } else {
        themeButton.textContent = "Dark mode";
    }

    themeButton.setAttribute("aria-pressed", darkModeOn);
});