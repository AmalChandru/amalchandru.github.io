// Contact links carry the address base64-encoded so it never sits in the HTML.
document.querySelectorAll("a[data-mail]").forEach((a) => {
  try { a.href = "mailto:" + atob(a.dataset.mail); } catch {}
});

// Copy buttons on code blocks.
document.querySelectorAll(".code").forEach((block) => {
  const btn = document.createElement("button");
  btn.className = "button copy"; btn.type = "button"; btn.textContent = "Copy";
  btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(block.querySelector("pre").innerText); btn.textContent = "Copied"; }
    catch { btn.textContent = "Failed"; }
    setTimeout(() => (btn.textContent = "Copy"), 1500);
  });
  block.append(btn);
});
