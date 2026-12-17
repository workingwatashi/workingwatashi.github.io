// Find the dark mode button on the page.
const themeButton = document.getElementById("themeButton");

// Remember the visitor's choice in this browser.
const savedTheme = localStorage.getItem("resumeWebsiteTheme");

// Apply the saved choice when a page opens.
if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
}

function updateThemeButton() {
  if (!themeButton) return;

  const isDark = document.body.classList.contains("dark-theme");
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
}

// Set the correct button label when the page loads.
updateThemeButton();

// Switch themes when the visitor clicks the button.
if (themeButton) {
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");
    localStorage.setItem("resumeWebsiteTheme", isDark ? "dark" : "light");

    updateThemeButton();
  });
}