const tokenKey = "rootToken";

const getToken = () => window.localStorage.getItem(tokenKey) || "";
const setToken = (token) => window.localStorage.setItem(tokenKey, token);

const rootFetch = async (url, options = {}) => {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };
  if (token) {
    headers["x-root-token"] = token;
  }
  const response = await fetch(url, { ...options, headers });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errorMessage = payload.error || "Root access denied.";
    throw new Error(errorMessage);
  }
  return payload;
};

const setStatus = (message, tone = "neutral") => {
  const status = document.querySelector("[data-root-status]");
  if (!status) {
    return;
  }
  status.textContent = message;
  status.dataset.tone = tone;
};

const bindTokenInput = () => {
  const input = document.querySelector("[data-root-token]");
  if (!input) {
    return;
  }
  input.value = getToken();
  input.addEventListener("input", (event) => {
    setToken(event.target.value.trim());
    setStatus("Token stored. The Root Law listens.");
  });
};

const bindFateEditor = () => {
  const form = document.querySelector('[data-root-form="fate"]');
  if (!form) {
    return;
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const targetId = formData.get("targetId");
    const mutation = formData.get("mutation");
    try {
      await rootFetch("/api/root/fate-editor", {
        method: "POST",
        body: JSON.stringify({ targetId, mutation })
      });
      setStatus("Fate edit committed. The ledger bleeds.", "success");
      form.reset();
    } catch (error) {
      setStatus(error.message, "error");
    }
  });
};

const bindTimeline = () => {
  const form = document.querySelector('[data-root-form="timeline"]');
  if (!form) {
    return;
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const era = formData.get("era");
    const action = formData.get("action");
    try {
      await rootFetch("/api/root/timeline/collapse", {
        method: "POST",
        body: JSON.stringify({ era, action })
      });
      setStatus("Timeline manipulated. The cost will arrive.", "success");
    } catch (error) {
      setStatus(error.message, "error");
    }
  });
};

const bindProphecy = () => {
  const button = document.querySelector('[data-root-action="prophecy"]');
  const output = document.querySelector("[data-prophecy-output]");
  if (!button || !output) {
    return;
  }
  button.addEventListener("click", async () => {
    try {
      const data = await rootFetch("/api/root/prophecy/generate", {
        method: "POST"
      });
      output.textContent = data.prophecy;
      setStatus("A new prophecy leaks into the canon.", "success");
    } catch (error) {
      output.textContent = "The prophecy is sealed.";
      setStatus(error.message, "error");
    }
  });
};

const bindDeathLocks = () => {
  document.querySelectorAll("[data-lock-id]").forEach((toggle) => {
    toggle.addEventListener("change", async (event) => {
      const lockId = event.target.dataset.lockId;
      try {
        await rootFetch("/api/root/death-locks", {
          method: "POST",
          body: JSON.stringify({ lockId, locked: event.target.checked })
        });
        setStatus("Death lock updated. The outcome is sealed.", "success");
      } catch (error) {
        setStatus(error.message, "error");
        event.target.checked = !event.target.checked;
      }
    });
  });
};

const bindApostleSpawns = () => {
  document.querySelectorAll("[data-apostle-id]").forEach((toggle) => {
    toggle.addEventListener("change", async (event) => {
      const apostleId = event.target.dataset.apostleId;
      try {
        await rootFetch("/api/root/apostles/spawn", {
          method: "POST",
          body: JSON.stringify({ apostleId, active: event.target.checked })
        });
        setStatus("Apostle deployment updated.", "success");
      } catch (error) {
        setStatus(error.message, "error");
        event.target.checked = !event.target.checked;
      }
    });
  });
};

const bindCanonSeal = () => {
  const button = document.querySelector('[data-root-action="canon"]');
  if (!button) {
    return;
  }
  button.addEventListener("click", async () => {
    const sealed = button.dataset.canonSealed === "true";
    try {
      await rootFetch("/api/root/canon-seal", {
        method: "POST",
        body: JSON.stringify({ seal: !sealed })
      });
      button.dataset.canonSealed = String(!sealed);
      setStatus(!sealed ? "Canon seal engaged." : "Canon seal opened.", "success");
    } catch (error) {
      setStatus(error.message, "error");
    }
  });
};

document.addEventListener("DOMContentLoaded", () => {
  bindTokenInput();
  bindFateEditor();
  bindTimeline();
  bindProphecy();
  bindDeathLocks();
  bindApostleSpawns();
  bindCanonSeal();
});
