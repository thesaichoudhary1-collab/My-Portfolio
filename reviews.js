// ===== Reviews - reviews.js =====

// Apps Script ka Web app URL yahan paste karein

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwc9vDevq-X-SJajVifvRNZ7tObBHk90zynGkOMMiQL2BJ-BH4cO_b4D3-dnqAxJBCg/exec";
const listEl = document.getElementById("reviewList");
const form = document.getElementById("reviewForm");
const msgEl = document.getElementById("formMsg");
const btn = document.getElementById("submitBtn");

function stars(n) {
  n = Math.min(5, Math.max(1, Number(n) || 5));
  return "★".repeat(n) + "☆".repeat(5 - n);
}

// Reviews screen par dikhana (textContent use kiya hai, taaki koi harmful code na chale)
function renderReviews(data) {
  listEl.innerHTML = "";

  if (!data.length) {
    const p = document.createElement("p");
    p.className = "no-review";
    p.textContent = "No reviews yet. Be the first to leave one!";
    listEl.appendChild(p);
    return;
  }

  data.forEach((r) => {
    const card = document.createElement("div");
    card.className = "review-card";

    const top = document.createElement("div");
    top.className = "review-top";

    const avatar = document.createElement("div");
    avatar.className = "review-avatar";
    avatar.textContent = String(r.name || "?").trim().charAt(0).toUpperCase();

    const who = document.createElement("div");
    const name = document.createElement("span");
    name.className = "review-name";
    name.textContent = r.name;
    const date = document.createElement("span");
    date.className = "review-date";
    date.textContent = r.date || "";
    who.appendChild(name);
    who.appendChild(date);

    const st = document.createElement("div");
    st.className = "review-stars";
    st.textContent = stars(r.rating);

    top.appendChild(avatar);
    top.appendChild(who);
    top.appendChild(st);

    const text = document.createElement("p");
    text.className = "review-text";
    text.textContent = r.review;

    card.appendChild(top);
    card.appendChild(text);
    listEl.appendChild(card);
  });
}

function showMsg(text, ok) {
  msgEl.textContent = text;
  msgEl.className = "form-msg " + (ok ? "ok" : "err");
}

// Approved reviews load karna
async function loadReviews() {
  if (SCRIPT_URL.includes("PASTE_YOUR")) {
    listEl.innerHTML = '<p class="no-review">Reviews jaldi yahan dikhenge.</p>';
    return;
  }
  try {
    const res = await fetch(SCRIPT_URL);
    const data = await res.json();
    renderReviews(Array.isArray(data) ? data : []);
  } catch (err) {
    listEl.innerHTML = '<p class="no-review">Reviews abhi load nahi ho paaye.</p>';
  }
}

// Review submit karna
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (SCRIPT_URL.includes("PASTE_YOUR")) {
    showMsg("Review form abhi setup ho raha hai. Thodi der baad try karein.", false);
    return;
  }

  btn.disabled = true;
  btn.textContent = "Sending...";
  showMsg("", true);

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams(new FormData(form))
    });
    form.reset();
    showMsg("Thank you! Your review has been sent. It will appear after approval.", true);
  } catch (err) {
    showMsg("Something went wrong. Please try again.", false);
  }

  btn.disabled = false;
  btn.innerHTML = '<i class="bi bi-send"></i> Submit Review';
});

loadReviews();