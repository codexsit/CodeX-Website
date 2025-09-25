import "./style.css";

// Immediate redirect to CodeX website
window.location.replace("https://codexsit.github.io");

// Fallback content in case redirect doesn't work immediately
document.querySelector("#app").innerHTML = `
  <div class="redirect-container">
    <h1>Redirecting to CodeX...</h1>
    <p>If you are not redirected automatically, <a href="https://codexsit.github.io">click here</a>.</p>
    <div class="spinner"></div>
  </div>
`;
