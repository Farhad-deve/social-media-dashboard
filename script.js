// Theme changing
const themeToggle = document.getElementById('toggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
    themeToggle.checked = false;
} else {
    body.classList.remove('dark-theme');
    themeToggle.checked = true;
}

themeToggle.addEventListener("click", () => {
    body.classList.toggle('dark-theme');

    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});