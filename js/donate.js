// Shared Parent-Gated Donate & Support Widget for Abao Apps (Magic Keys + Word Quest)
// ================================================================================
// HOW TO ACTIVATE DONATIONS (takes 10 seconds!):
// Just paste your real link(s) or QR image path below and push to GitHub!
// Leave any unused option as "" (empty string) to hide it automatically.
// ================================================================================
window.ABAO_DONATE_CONFIG = {
  creatorStory:
    "Hi! I built Magic Keys and Word Quest for my 6-year-old daughter so kids can learn typing and English vocabulary 100% free, with zero ads and zero paywalls.",
  // Paste any donation links you want to show (examples below):
  kofi: "",           // e.g. "https://ko-fi.com/greenwind89"
  buyMeACoffee: "",   // e.g. "https://buymeacoffee.com/greenwind89"
  paypal: "",         // e.g. "https://paypal.me/greenwind89"
  githubSponsors: "", // e.g. "https://github.com/sponsors/greenwind89"
  // Optional QR code image for VietQR / MoMo / Bank transfer (place image in repo root or assets/):
  qrImage: "",        // e.g. "assets/donate-qr.png"
  qrCaption: "Scan QR with your banking app or e-wallet",
  // Always-available free ways parents can support:
  repoUrl: "https://github.com/greenwind89/abao-apps",
};

(() => {
  const cfg = window.ABAO_DONATE_CONFIG || {};
  const isSubpage = window.location.pathname.includes("/vocab");

  function resolveAsset(path) {
    if (!path) return "";
    if (/^https?:\/\//i.test(path) || path.startsWith("/")) return path;
    return isSubpage ? `../${path}` : path;
  }

  function injectStyles() {
    if (document.getElementById("abao-donate-styles")) return;
    const style = document.createElement("style");
    style.id = "abao-donate-styles";
    style.textContent = `
      .abao-footer {
        max-width: 1140px;
        margin: 8px auto 26px;
        padding: 12px 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        flex-wrap: wrap;
        font-size: 0.9rem;
        color: #6b6388;
        text-align: center;
      }
      .abao-support-btn {
        border: 2px solid #ffd0e8;
        background: rgba(255, 255, 255, 0.92);
        color: #c93d84;
        font-family: "Fredoka", "Nunito", sans-serif;
        font-size: 0.9rem;
        padding: 6px 14px;
        border-radius: 999px;
        cursor: pointer;
        transition: transform 0.14s ease, box-shadow 0.14s ease;
      }
      .abao-support-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 14px rgba(230, 74, 150, 0.18);
      }
      .abao-gate-row {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 8px;
        margin: 12px 0;
      }
      .abao-gate-input {
        width: 96px;
        text-align: center;
        font-family: "Fredoka", sans-serif;
        font-size: 1.3rem;
        padding: 7px 10px;
        border-radius: 14px;
        border: 2.5px solid #d7c7ff;
        color: #3c2a4d;
        outline: none;
      }
      .abao-gate-input:focus { border-color: #ff6fb5; }
      .abao-gate-err {
        color: #d94848;
        font-size: 0.88rem;
        min-height: 18px;
        margin-bottom: 6px;
      }
      .abao-donate-links {
        display: flex;
        flex-direction: column;
        gap: 9px;
        margin: 12px 0;
      }
      .abao-donate-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        text-decoration: none;
        padding: 10px 16px;
        border-radius: 999px;
        font-family: "Fredoka", sans-serif;
        font-size: 1rem;
        color: #fff;
        background: linear-gradient(135deg, #ff6fb5, #8e6cff);
        box-shadow: 0 5px 14px rgba(142, 108, 255, 0.25);
        transition: transform 0.14s ease;
      }
      .abao-donate-link:hover { transform: translateY(-2px); }
      .abao-donate-link.kofi { background: linear-gradient(135deg, #29abe0, #5b7cff); }
      .abao-donate-link.bmc { background: linear-gradient(135deg, #ff9f1c, #ff6f61); }
      .abao-donate-link.paypal { background: linear-gradient(135deg, #0070ba, #1546a0); }
      .abao-donate-link.gh { background: linear-gradient(135deg, #5e548e, #3c2a4d); }
      .abao-donate-link.secondary {
        background: #f6f2ff;
        color: #5b43e6;
        border: 2px solid #d7c7ff;
        box-shadow: none;
      }
      .abao-qr-wrap {
        background: #fff9f2;
        border: 2px dashed #ffc978;
        border-radius: 18px;
        padding: 10px;
        margin: 10px 0;
      }
      .abao-qr-wrap img {
        max-width: 170px;
        max-height: 170px;
        border-radius: 12px;
        display: block;
        margin: 0 auto 6px;
      }
      .abao-qr-caption { font-size: 0.85rem; color: #6f5b84; }
      .abao-close-x {
        position: absolute;
        top: 12px;
        right: 14px;
        border: none;
        background: #f4eeff;
        color: #5b43e6;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        font-size: 1rem;
        cursor: pointer;
      }
      .abao-donate-card { position: relative; }
    `;
    document.head.appendChild(style);
  }

  function buildDonateButtonsHtml() {
    const btns = [];
    if (cfg.kofi) {
      btns.push(`<a class="abao-donate-link kofi" href="${cfg.kofi}" target="_blank" rel="noopener noreferrer">☕ Support on Ko-fi (0% Fee)</a>`);
    }
    if (cfg.buyMeACoffee) {
      btns.push(`<a class="abao-donate-link bmc" href="${cfg.buyMeACoffee}" target="_blank" rel="noopener noreferrer">🍦 Buy Us an Ice Cream (Buy Me a Coffee)</a>`);
    }
    if (cfg.paypal) {
      btns.push(`<a class="abao-donate-link paypal" href="${cfg.paypal}" target="_blank" rel="noopener noreferrer">💙 Donate via PayPal</a>`);
    }
    if (cfg.githubSponsors) {
      btns.push(`<a class="abao-donate-link gh" href="${cfg.githubSponsors}" target="_blank" rel="noopener noreferrer">💖 GitHub Sponsors</a>`);
    }

    const qrHtml = cfg.qrImage
      ? `<div class="abao-qr-wrap"><img src="${resolveAsset(cfg.qrImage)}" alt="Donation QR Code" /><div class="abao-qr-caption">${cfg.qrCaption || ""}</div></div>`
      : "";

    const hasDirectDonate = btns.length > 0 || Boolean(cfg.qrImage);
    const setupNote = hasDirectDonate
      ? ""
      : `<p style="font-size:0.86rem;color:#6f5b84;background:#fff8ec;border:1.5px dashed #ffd080;border-radius:14px;padding:8px 10px;margin:8px 0;">Tip for site owner: add your Ko-fi, Buy Me a Coffee, PayPal, or QR code in <code>js/donate.js</code> to enable direct donations here!</p>`;

    return `
      ${qrHtml}
      <div class="abao-donate-links">
        ${btns.join("")}
        ${setupNote}
        <button type="button" id="abao-copy-share" class="abao-donate-link secondary">🔗 Copy Link to Share with Other Parents</button>
        ${cfg.repoUrl ? `<a class="abao-donate-link secondary" href="${cfg.repoUrl}" target="_blank" rel="noopener noreferrer">⭐ Star Abao Apps on GitHub</a>` : ""}
      </div>
    `;
  }

  function mount() {
    injectStyles();

    // Subtle kid-safe footer
    const footer = document.createElement("footer");
    footer.className = "abao-footer";
    footer.innerHTML = `
      <span>Made with 💖 for young learners • 100% Free &amp; Ad-Free</span>
      <button type="button" id="abao-open-support" class="abao-support-btn">☕ Support / Donate (Parents)</button>
    `;
    document.body.appendChild(footer);

    // Parent-gated modal
    const modal = document.createElement("div");
    modal.id = "abao-donate-modal";
    modal.className = "modal hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-card abao-donate-card">
        <button type="button" id="abao-close-modal" class="abao-close-x" aria-label="Close">✕</button>
        <div id="abao-gate-step">
          <div style="font-size:2.4rem;margin-bottom:4px;">🔒👨‍👩‍👧</div>
          <h2>Parents Only Check</h2>
          <p class="cel-message" style="margin-top:6px;">To keep kids safe from external links, solve this quick math question:</p>
          <div style="font-family:'Fredoka',sans-serif;font-size:1.5rem;margin:6px 0;" id="abao-gate-q">7 × 8 = ?</div>
          <div class="abao-gate-row">
            <input type="number" id="abao-gate-input" class="abao-gate-input" inputmode="numeric" placeholder="?" aria-label="Answer" />
            <button type="button" id="abao-gate-submit" class="primary-btn small-btn">Unlock</button>
          </div>
          <div id="abao-gate-err" class="abao-gate-err"></div>
        </div>
        <div id="abao-donate-step" class="hidden">
          <div style="font-size:2.4rem;margin-bottom:4px;">💖☕🦄</div>
          <h2>Thank You for Supporting Free Learning!</h2>
          <p class="cel-message" style="margin-top:6px;">${cfg.creatorStory || ""}</p>
          <div id="abao-donate-body"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    let expectedAnswer = 56;
    const gateStep = document.getElementById("abao-gate-step");
    const donateStep = document.getElementById("abao-donate-step");
    const gateQ = document.getElementById("abao-gate-q");
    const gateInput = document.getElementById("abao-gate-input");
    const gateErr = document.getElementById("abao-gate-err");
    const donateBody = document.getElementById("abao-donate-body");

    function openSupport() {
      const a = 6 + Math.floor(Math.random() * 4); // 6..9
      const b = 6 + Math.floor(Math.random() * 4); // 6..9
      expectedAnswer = a * b;
      gateQ.textContent = `${a} × ${b} = ?`;
      gateInput.value = "";
      gateErr.textContent = "";
      gateStep.classList.remove("hidden");
      donateStep.classList.add("hidden");
      modal.classList.remove("hidden");
      setTimeout(() => gateInput.focus(), 60);
    }

    function closeSupport() {
      modal.classList.add("hidden");
    }

    function verifyGate() {
      if (Number(gateInput.value.trim()) === expectedAnswer) {
        gateStep.classList.add("hidden");
        donateBody.innerHTML = buildDonateButtonsHtml();
        donateStep.classList.remove("hidden");

        const shareBtn = document.getElementById("abao-copy-share");
        if (shareBtn) {
          shareBtn.addEventListener("click", () => {
            const url = window.location.origin + window.location.pathname;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(url).then(() => {
                shareBtn.textContent = "✅ Link Copied! Thank you for sharing!";
              }).catch(() => {
                shareBtn.textContent = `Share: ${url}`;
              });
            } else {
              shareBtn.textContent = `Share: ${url}`;
            }
          });
        }
      } else {
        gateErr.textContent = "Oops! Try again (grown-ups only 😊)";
        gateInput.select();
      }
    }

    document.getElementById("abao-open-support").addEventListener("click", openSupport);
    document.getElementById("abao-close-modal").addEventListener("click", closeSupport);
    document.getElementById("abao-gate-submit").addEventListener("click", verifyGate);
    gateInput.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") {
        e.preventDefault();
        verifyGate();
      } else if (e.key === "Escape") {
        closeSupport();
      }
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeSupport();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
