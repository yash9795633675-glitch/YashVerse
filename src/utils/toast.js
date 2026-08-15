export function showToast(message, type = "info", timeout = 3000) {
  const id = `toast-${Date.now()}`;
  const containerId = "__yashverse_toast_container";

  let container = document.getElementById(containerId);
  if (!container) {
    container = document.createElement("div");
    container.id = containerId;
    container.style.position = "fixed";
    container.style.top = "20px";
    container.style.right = "20px";
    container.style.zIndex = 99999;
    document.body.appendChild(container);
  }

  const el = document.createElement("div");
  el.id = id;
  el.style.marginTop = "8px";
  el.style.minWidth = "200px";
  el.style.padding = "12px 16px";
  el.style.borderRadius = "10px";
  el.style.color = "white";
  el.style.boxShadow = "0 6px 18px rgba(2,6,23,0.6)";
  el.style.opacity = "0";
  el.style.transition = "opacity 200ms ease, transform 200ms ease";
  el.style.transform = "translateY(-6px)";

  if (type === "error") el.style.background = "#ef4444"; // red-500
  else if (type === "success") el.style.background = "#10b981"; // emerald-500
  else if (type === "warn") el.style.background = "#f59e0b"; // amber-500
  else el.style.background = "#0ea5e9"; // sky-500

  el.textContent = message;

  container.appendChild(el);

  // trigger show
  requestAnimationFrame(() => {
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  });

  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(-6px)";
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
      // remove container if empty
      if (container && container.childElementCount === 0 && container.parentNode) {
        container.parentNode.removeChild(container);
      }
    }, 220);
  }, timeout);
}

export default showToast;
