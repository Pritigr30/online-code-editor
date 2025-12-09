// Run code logic
const runBtn = document.getElementById("run-btn");
const output = document.getElementById("output");

runBtn.addEventListener("click", () => {
  const html = document.getElementById("html-code").value;
  const css = document.getElementById("css-code").value;
  const js = document.getElementById("js-code").value;

  const content = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>${css}</style>
    </head>
    <body>
      ${html}
      <script>${js}<\/script>
    </body>
    </html>
  `;

  output.srcdoc = content;
});

// Dark/Light mode toggle
const toggleBtn = document.getElementById("theme-toggle");
let isDark = true;

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  isDark = !isDark;
  toggleBtn.textContent = isDark ? "🌙 Dark Mode" : "☀️ Light Mode";
});
