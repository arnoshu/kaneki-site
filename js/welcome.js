// welcome.js — requirement (a): welcome pop-up, loaded ONLY on index.html.
// The whole pop-up window is created with JavaScript when the page loads.

function showWelcome() {
  const overlay = document.createElement("div");
  overlay.className = "welcome-overlay";

  const box = document.createElement("div");
  box.className = "welcome-box";
  box.innerHTML =
    '<span class="jp">ようこそ</span>' +
    '<h2>Welcome</h2>' +
    '<p>You just stepped into a fan page about Ken Kaneki, the one-eyed hero of Tokyo Ghoul. ' +
    'Grab a coffee at Anteiku and look around.</p>';

  const closeBtn = document.createElement("button");
  closeBtn.className = "btn";
  closeBtn.textContent = "Enter the 20th Ward";
  closeBtn.addEventListener("click", () => overlay.remove());

  // clicking the dark background also closes it
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });

  box.appendChild(closeBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  closeBtn.focus();
}

window.addEventListener("load", showWelcome);
