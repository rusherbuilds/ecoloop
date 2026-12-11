(function () {
  const API = "/api/v1/workflow-package/status";
  let lastState = "";
  function renderOperationsPackagePanel(status) {
    const title = document.querySelector(".pagehead h1");
    const content = document.querySelector(".content");
    const isOperations = title && title.textContent.trim() === "Workflow operations";
    let panel = document.getElementById("ecoloop-workflow-package-panel");
    if (!isOperations || !content) {
      if (panel) panel.remove();
      return;
    }
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "ecoloop-workflow-package-panel";
      panel.className = "panel";
      const head = document.createElement("div");
      head.className = "panel-head";
      const h2 = document.createElement("h2");
      h2.textContent = "Required AI workflow package";
      head.appendChild(h2);
      const body = document.createElement("div");
      body.className = "pad";
      const state = document.createElement("span");
      state.className = "pill";
      state.id = "ecoloop-workflow-package-state";
      const path = document.createElement("p");
      path.className = "mono";
      path.id = "ecoloop-workflow-package-path";
      const detail = document.createElement("small");
      detail.id = "ecoloop-workflow-package-detail";
      const note = document.createElement("p");
      note.className = "muted";
      note.textContent = "The backend refuses workflow execution if this directory or any sealed file is missing or modified.";
      body.append(state, path, detail, note);
      panel.append(head, body);
      const pageHead = content.querySelector(":scope > .pagehead");
      if (pageHead && pageHead.nextSibling) content.insertBefore(panel, pageHead.nextSibling);
      else content.prepend(panel);
    }
    const stateNode = document.getElementById("ecoloop-workflow-package-state");
    const pathNode = document.getElementById("ecoloop-workflow-package-path");
    const detailNode = document.getElementById("ecoloop-workflow-package-detail");
    const available = status && status.available === true;
    const stateText = available ? "VERIFIED" : "BLOCKED";
    const pathText = (status && status.path) || "ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3";
    const detailText = available
      ? `SHA-256 verified · ${status.file_count} sealed files · v${status.version}`
      : ((status && status.reason) || "Required package is unavailable");
    if (stateNode.textContent !== stateText) stateNode.textContent = stateText;
    const stateClass = "pill " + (available ? "good" : "bad");
    if (stateNode.className !== stateClass) stateNode.className = stateClass;
    if (pathNode.textContent !== pathText) pathNode.textContent = pathText;
    if (detailNode.textContent !== detailText) detailNode.textContent = detailText;
  }
  async function refreshWorkflowPackageBadge() {
    const header = document.querySelector("header");
    const badge = header && header.querySelector(".indicator");
    if (!header || !badge) return;
    try {
      const response = await fetch(API, { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) throw new Error("Workflow package status unavailable");
      const status = await response.json();
      const available = status.available === true;
      const state = available ? "SEALED" : "BLOCKED";
      if (state !== lastState || badge.dataset.packagePath !== status.path) {
        badge.replaceChildren();
        const dot = document.createElement("span");
        dot.className = "dot";
        dot.style.background = available ? "#9bce98" : "#d86a6a";
        dot.style.boxShadow = available ? "0 0 0 3px #9bce9816" : "0 0 0 3px #d86a6a22";
        badge.append(dot, document.createTextNode("AI Workflows · " + state));
        badge.dataset.packagePath = status.path || "";
        badge.title = available
          ? `${status.path} · ${status.file_count} SHA-256 verified files · v${status.version}`
          : (status.reason || "Required AI workflow package is unavailable");
        lastState = state;
      }
      renderOperationsPackagePanel(status);
      if (!available) {
        document.querySelectorAll("button").forEach((button) => {
          if ((button.textContent || "").toLowerCase().includes("execute workflow")) {
            button.disabled = true;
            button.title = status.reason || "Required AI workflow package is unavailable";
          }
        });
      }
    } catch (error) {
      badge.textContent = "AI Workflows · UNAVAILABLE";
      badge.title = String(error);
      lastState = "UNAVAILABLE";
      renderOperationsPackagePanel({available:false,reason:String(error)});
      document.querySelectorAll("button").forEach((button) => {
        if ((button.textContent || "").toLowerCase().includes("execute workflow")) button.disabled = true;
      });
    }
  }
  const observer = new MutationObserver(() => { refreshWorkflowPackageBadge(); });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshWorkflowPackageBadge();
  });
  setInterval(refreshWorkflowPackageBadge, 15000);
  refreshWorkflowPackageBadge();
})();
