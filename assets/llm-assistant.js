(function () {
  "use strict";

  const KNOWLEDGE = [
    {
      id: "intro",
      title: "Profile & Education",
      keywords: [
        "who", "about", "bio", "background", "intro", "yourself",
        "education", "college", "supaul", "sce", "btech", "b.tech", "electrical",
        "engineering", "branch", "year", "3rd", "student", "degree", "location", "bihar"
      ],
      answer:
        "Prince Kumar is a 3rd-year B.Tech Electrical Engineering undergraduate (2024–2028) at Supaul College of Engineering, Bihar, India. He focuses on Embedded Systems, ESP32/ESP-IDF firmware, Wi-Fi Channel State Information (CSI) sensing, IoT, and power electronics.",
      action: { label: "Jump to About", href: "#about" }
    },
    {
      id: "csi",
      title: "ESP32-CSI-Sense",
      keywords: [
        "csi", "sense", "wifi", "wi-fi", "wireless", "presence", "human",
        "detection", "occupancy", "esp-idf", "freertos", "iq", "subcarrier",
        "mad", "baseline", "numpy", "pyserial", "matplotlib", "tkinter",
        "dashboard", "telemetry", "rx_cb", "camera-free", "repo"
      ],
      answer:
        "ESP32-CSI-Sense (Aug 2026 – Present) is a camera-free human presence detection system. It pairs ESP-IDF station CSI firmware (wifi_csi_rx_cb, FreeRTOS queues, WIFI_PS_NONE) with a Python signal-processing pipeline (NumPy, PySerial, Matplotlib, Tkinter) featuring MAD empty-room baseline calibration, 4-state classification (Empty, Stationary Presence, Moving, Calibrating), and an HTTP 2D web dashboard.",
      action: { label: "Open CSI Details", modal: "csi" }
    },
    {
      id: "mppt",
      title: "MPPT Solar Power System",
      keywords: [
        "mppt", "solar", "pv", "photovoltaic", "inverter", "buck", "dc-dc",
        "dc-ac", "pwm", "ina226", "mcp4725", "dac", "lcd", "i2c", "power",
        "electronics", "perturb", "observe", "circuit"
      ],
      answer:
        "The MPPT Solar Power & Inverter System (Apr 2026) extracts peak photovoltaic power using a Perturb & Observe (P&O) control loop on ESP32. It reads voltage and shunt current via an INA226 sensor (0x40), adjusts the operating point through an MCP4725 12-bit DAC (0x60), drives DC-DC/DC-AC conversion stages, and shows live V/I/Power telemetry on a 20×4 I2C LCD (0x27).",
      action: { label: "Open MPPT Details", modal: "mppt" }
    },
    {
      id: "car",
      title: "Autonomous Obstacle-Avoiding Robot",
      keywords: [
        "robot", "car", "object", "obstacle", "avoiding", "autonomous",
        "arduino", "ultrasonic", "motor", "driver", "rank", "2nd", "second",
        "award", "prize", "competition", "robotics"
      ],
      answer:
        "Built in Nov 2025, the Autonomous Obstacle-Avoiding Robot uses an Arduino, ultrasonic distance sensing, and motor driver logic for real-time obstacle avoidance—securing 2nd Rank in the technical robotics competition at Supaul College of Engineering.",
      action: { label: "Open Robot Details", modal: "car" }
    },
    {
      id: "bsptcl",
      title: "BSPTCL Substation Internship",
      keywords: [
        "bsptcl", "intern", "internship", "experience", "work", "substation",
        "transmission", "distribution", "transformer", "switchgear", "protection",
        "safety", "company", "field", "dec", "jan"
      ],
      answer:
        "Prince completed a 2-week Electrical Engineering internship at Bihar State Power Transmission Company Limited (BSPTCL), Supaul (Dec 2025 – Jan 2026). He observed live substation operations and studied power transformers, switchgear, protection schemes, and safety protocols.",
      action: { label: "View Journey", href: "#journey" }
    },
    {
      id: "skills",
      title: "Technical Skills & Stack",
      keywords: [
        "skill", "skills", "stack", "tech", "tool", "toolbox", "language",
        "languages", "python", "c", "html", "css", "javascript", "bootstrap",
        "git", "github", "esp32", "vlsi", "llm", "ai", "rag", "prompt"
      ],
      answer:
        "Core stack: Embedded & Hardware (ESP32/ESP-IDF, Arduino, FreeRTOS, I2C/UART, Circuit Design), Power & RF (Wi-Fi CSI, MPPT, DC-DC/DC-AC inversion, PWM, Substation Protection), Programming & DSP (C, Python, NumPy, PySerial, Matplotlib, Tkinter), and Web/AI Tooling (HTML5, CSS/Bootstrap, JS, Git/GitHub, HTTP Dashboards, Basic LLM/RAG integration).",
      action: { label: "View Skills", href: "#skills" }
    },
    {
      id: "certs",
      title: "Certifications & Leadership",
      keywords: [
        "cert", "certificate", "certifications", "training", "udemy", "vijesha",
        "webinar", "vlsi", "nss", "club", "leadership", "activity", "activities"
      ],
      answer:
        "Certifications & roles include: 'CSS, Bootstrap, JavaScript & Python Stack' (Udemy, Feb 2026), 'VLSI Design Made Easy' webinar (Vijesha IT Services LLP, Feb 2026), College Tech Club Coordinator/Member, and National Service Scheme (NSS) volunteer.",
      action: { label: "See Credentials", href: "#journey" }
    },
    {
      id: "contact",
      title: "Contact & Availability",
      keywords: [
        "contact", "email", "mail", "phone", "call", "number", "linkedin",
        "github", "hire", "available", "availability", "reach", "connect", "resume"
      ],
      answer:
        "Prince is open to research internships and hardware/embedded collaborations. Email: princekumarg699@gmail.com | Phone: +91 7004243780 | GitHub: github.com/princekumar699 | LinkedIn: linkedin.com/in/prince-kumar-4042a8382/.",
      action: { label: "Copy Email", copyEmail: "princekumarg699@gmail.com" }
    }
  ];

  const SYSTEM_PROMPT = [
    "You are a concise, accurate portfolio AI assistant for Prince Kumar.",
    "Answer strictly from these verified facts—never invent projects, grades, or employers:",
    "- Education: B.Tech Electrical Engineering (3rd Year, 2024–2028) at Supaul College of Engineering, Bihar, India.",
    "- Internship: Electrical Engineering Intern at BSPTCL Supaul Substation (Dec 2025 – Jan 2026, 2 weeks); studied live substation operations, power transformers, switchgear, and protection schemes.",
    "- Project 1: ESP32-CSI-Sense (Aug 2026 – Present, github.com/princekumar699/ESP32-CSI-Sense) — ESP-IDF station CSI firmware (wifi_csi_rx_cb, FreeRTOS queue, WIFI_PS_NONE), Python/NumPy MAD baseline calibration, 4-state presence sensing, and 2D HTTP dashboard.",
    "- Project 2: MPPT Solar Power & Inverter System (Apr 2026) — ESP32 Perturb & Observe MPPT with INA226 (0x40), MCP4725 12-bit DAC (0x60), 20x4 I2C LCD (0x27), DC-DC and DC-AC stages.",
    "- Project 3: Autonomous Obstacle-Avoiding Robot (Nov 2025) — Arduino ultrasonic robot; secured 2nd Rank in college competition.",
    "- Skills: ESP32 (ESP-IDF), Arduino, FreeRTOS, C, Python (NumPy, PySerial, Matplotlib, Tkinter), Circuit Design, Power Electronics, Wi-Fi CSI, HTML/CSS/Bootstrap/JS, Git/GitHub, Basic LLM/RAG integration.",
    "- Certifications & Leadership: Udemy Web & Python Stack (Feb 2026), Vijesha IT Services VLSI webinar (Feb 2026), College Tech Club, NSS.",
    "- Contact: princekumarg699@gmail.com | +91 7004243780 | github.com/princekumar699 | linkedin.com/in/prince-kumar-4042a8382/."
  ].join("\n");

  const STOPWORDS = new Set([
    "a", "an", "the", "is", "are", "was", "were", "be", "to", "of", "and", "or",
    "in", "on", "at", "for", "with", "me", "my", "i", "tell", "what", "how", "can",
    "you", "do", "does", "did", "have", "has", "his", "her", "their", "it", "this",
    "give", "please", "any", "prince", "kumar"
  ]);

  const SYNONYMS = {
    projects: ["csi", "mppt", "car"],
    project: ["csi", "mppt", "car"],
    work: ["csi", "mppt", "bsptcl"],
    built: ["csi", "mppt", "car"],
    hardware: ["esp32", "mppt", "circuit", "car"],
    firmware: ["esp-idf", "csi", "mppt"],
    coding: ["python", "c", "skills"],
    programming: ["python", "c", "skills"],
    hire: ["contact", "intern", "skills"],
    llm: ["skills", "intro"]
  };

  function tokenize(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9+.\-\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t && !STOPWORDS.has(t));
  }

  function isGreeting(raw) {
    const q = raw.trim().toLowerCase();
    return /^(hi|hello|hey|hii|yo|namaste|good\s*(morning|afternoon|evening)|help)\b[!?.]*$/.test(q);
  }

  function runLocalRag(query) {
    if (isGreeting(query)) {
      return {
        text: "Hi! I’m Prince’s portfolio assistant. Ask me about his ESP32-CSI-Sense repo, MPPT solar project, BSPTCL internship, technical skills, or contact info.",
        mode: "Local RAG",
        action: null
      };
    }

    const tokens = tokenize(query);
    if (!tokens.length) {
      if (/\b(prince|kumar)\b/i.test(query)) {
        return {
          text: KNOWLEDGE[0].answer,
          mode: "Local RAG",
          action: KNOWLEDGE[0].action
        };
      }
      return {
        text: "Ask a specific question about Prince’s projects (CSI-Sense, MPPT, Robotics), BSPTCL internship, skills, or contact details.",
        mode: "Local RAG",
        action: null
      };
    }

    // Expand tokens with domain synonyms
    const expanded = new Set(tokens);
    tokens.forEach((t) => {
      if (SYNONYMS[t]) SYNONYMS[t].forEach((s) => expanded.add(s));
    });

    const scored = KNOWLEDGE.map((chunk) => {
      let score = 0;
      const kwSet = new Set(chunk.keywords);
      expanded.forEach((tok) => {
        if (kwSet.has(tok)) {
          score += tokens.includes(tok) ? 3 : 1.5;
        } else if (tok.length >= 3) {
          for (const kw of chunk.keywords) {
            if (kw.length >= 3 && (kw.includes(tok) || tok.includes(kw))) {
              score += 1.2;
              break;
            }
          }
        }
      });
      if (chunk.id === "csi" && query.toLowerCase().includes("csi")) score += 3;
      if (chunk.id === "mppt" && query.toLowerCase().includes("mppt")) score += 3;
      if (chunk.id === "bsptcl" && query.toLowerCase().includes("bsptcl")) score += 3;
      if (chunk.id === "contact" && /\b(contact|email|phone|reach|linkedin)\b/i.test(query)) score += 3;
      return { chunk, score };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (!scored.length) {
      return {
        text: "I’m grounded in Prince Kumar’s portfolio and resume. Try asking about ESP32-CSI-Sense, the MPPT solar controller, the 2nd-rank autonomous robot, his BSPTCL substation internship, or connect a live LLM in ⚙ Settings for open-ended questions.",
        mode: "Local RAG",
        action: { label: "Explore Projects", href: "#projects" }
      };
    }

    const top = scored[0];
    const second = scored[1];
    // Combine top 2 if user asked a broad question (like "all projects" or "skills and internship")
    if (second && second.score >= top.score * 0.72 && tokens.some((t) => ["projects", "project", "all", "everything", "summary", "profile"].includes(t))) {
      return {
        text: `${top.chunk.answer}\n\n• ${second.chunk.title}: ${second.chunk.answer}`,
        mode: "Local RAG",
        action: top.chunk.action || null
      };
    }

    return {
      text: top.chunk.answer,
      mode: "Local RAG",
      action: top.chunk.action || null
    };
  }

  // Optional external LLM adapters (BYO Key / Local Ollama stored in sessionStorage only)
  const SESSION_KEY = "prince_portfolio_llm_cfg";

  function loadConfig() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : { provider: "local", endpoint: "", model: "", apiKey: "" };
    } catch {
      return { provider: "local", endpoint: "", model: "", apiKey: "" };
    }
  }

  function saveConfig(cfg) {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(cfg));
    } catch {
      // ignore storage errors
    }
  }

  async function callExternalLlm(cfg, history, userMsg) {
    if (cfg.provider === "gemini") {
      const model = (cfg.model || "gemini-2.5-flash").trim();
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const contents = [
        ...history.slice(-6).map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.text }]
        })),
        { role: "user", parts: [{ text: userMsg }] }
      ];
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": cfg.apiKey.trim()
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.4, maxOutputTokens: 320 }
        })
      });
      if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}`);
      const data = await res.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!reply) throw new Error("Empty response from Gemini API");
      return { text: reply.trim(), mode: model, action: null };
    }

    if (cfg.provider === "openai") {
      const endpoint = (cfg.endpoint || "http://localhost:11434/v1/chat/completions").trim();
      const model = (cfg.model || "llama3.2").trim();
      const headers = { "Content-Type": "application/json" };
      if (cfg.apiKey && cfg.apiKey.trim()) {
        headers.Authorization = `Bearer ${cfg.apiKey.trim()}`;
      }
      const messages = [
        { role: "system", content: SYSTEM_PROMPT },
        ...history.slice(-6).map((m) => ({ role: m.role, content: m.text })),
        { role: "user", content: userMsg }
      ];
      const res = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({ model, messages, temperature: 0.4, max_tokens: 320 })
      });
      if (!res.ok) throw new Error(`LLM Endpoint HTTP ${res.status}`);
      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content;
      if (!reply) throw new Error("Empty response from endpoint");
      return { text: reply.trim(), mode: model, action: null };
    }

    return runLocalRag(userMsg);
  }

  // DOM Binding
  const fab = document.getElementById("ai-fab");
  const heroAskBtn = document.getElementById("hero-ask-ai");
  const drawer = document.getElementById("ai-drawer");
  const closeBtn = document.getElementById("ai-close");
  const clearBtn = document.getElementById("ai-clear");
  const gearBtn = document.getElementById("ai-gear");
  const settingsBox = document.getElementById("ai-settings");
  const providerSel = document.getElementById("ai-provider");
  const endpointRow = document.getElementById("ai-endpoint-row");
  const endpointInp = document.getElementById("ai-endpoint");
  const modelRow = document.getElementById("ai-model-row");
  const modelInp = document.getElementById("ai-model");
  const keyRow = document.getElementById("ai-key-row");
  const keyInp = document.getElementById("ai-key");
  const saveCfgBtn = document.getElementById("ai-save-cfg");
  const modeBadge = document.getElementById("ai-mode-badge");
  const msgList = document.getElementById("ai-messages");
  const form = document.getElementById("ai-form");
  const input = document.getElementById("ai-input");
  const sendBtn = document.getElementById("ai-send");
  const promptChips = document.querySelectorAll(".ai-chip");

  if (!fab || !drawer || !msgList || !form || !input) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const history = [];
  let isBusy = false;

  function syncSettingsUI(cfg) {
    providerSel.value = cfg.provider || "local";
    endpointInp.value = cfg.endpoint || "";
    modelInp.value = cfg.model || "";
    keyInp.value = cfg.apiKey || "";

    const isLocal = cfg.provider === "local";
    const isOpenAI = cfg.provider === "openai";
    endpointRow.style.display = isOpenAI ? "block" : "none";
    modelRow.style.display = isLocal ? "none" : "block";
    keyRow.style.display = isLocal ? "none" : "block";

    if (cfg.provider === "gemini" && cfg.apiKey) {
      modeBadge.textContent = cfg.model || "Gemini";
    } else if (cfg.provider === "openai" && cfg.endpoint) {
      modeBadge.textContent = cfg.model || "Custom LLM";
    } else {
      modeBadge.textContent = "Local RAG";
    }
  }

  function scrollMessagesToBottom() {
    msgList.scrollTop = msgList.scrollHeight;
  }

  function attachActionElement(bubble, action) {
    if (!action) return;
    const btn = document.createElement(action.href ? "a" : "button");
    btn.className = "ai-action-link";
    btn.textContent = action.label + " →";
    if (action.href) {
      btn.href = action.href;
      btn.addEventListener("click", () => {
        if (window.innerWidth <= 640) toggleDrawer(false);
      });
    } else if (action.modal) {
      btn.type = "button";
      btn.addEventListener("click", () => {
        const cardBtn = document.querySelector(`.card[data-project="${action.modal}"] .inspect-btn`);
        if (cardBtn) cardBtn.click();
      });
    } else if (action.copyEmail) {
      btn.type = "button";
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(action.copyEmail);
          btn.textContent = "✓ Email Copied";
        } catch {
          btn.textContent = action.copyEmail;
        }
      });
    }
    bubble.appendChild(btn);
  }

  function appendMessage(role, text, opts = {}) {
    const row = document.createElement("div");
    row.className = `ai-msg ${role}`;

    const bubble = document.createElement("div");
    bubble.className = "ai-bubble";

    const textEl = document.createElement("div");
    textEl.className = "ai-text";
    bubble.appendChild(textEl);
    row.appendChild(bubble);
    msgList.appendChild(row);

    if (role === "assistant" && opts.stream && !reducedMotion) {
      const words = text.split(/(\s+)/);
      let i = 0;
      textEl.classList.add("typing");
      return new Promise((resolve) => {
        const timer = setInterval(() => {
          textEl.textContent += words[i] || "";
          i++;
          scrollMessagesToBottom();
          if (i >= words.length) {
            clearInterval(timer);
            textEl.classList.remove("typing");
            attachActionElement(bubble, opts.action);
            scrollMessagesToBottom();
            resolve();
          }
        }, 20);
      });
    }

    textEl.textContent = text;
    attachActionElement(bubble, opts.action);
    scrollMessagesToBottom();
    return Promise.resolve();
  }

  function showWelcome() {
    msgList.replaceChildren();
    history.length = 0;
    appendMessage(
      "assistant",
      "Hi! I’m Prince’s Portfolio Assistant. Ask me about his ESP32-CSI-Sense repo, MPPT solar controller, BSPTCL internship, skills, or contact details.",
      { stream: false }
    );
  }

  function toggleDrawer(force) {
    const open = typeof force === "boolean" ? force : !drawer.classList.contains("open");
    drawer.classList.toggle("open", open);
    fab.setAttribute("aria-expanded", String(open));
    if (open) {
      setTimeout(() => input.focus(), 60);
    }
  }

  async function handleQuery(rawText) {
    const q = rawText.trim();
    if (!q || isBusy) return;

    isBusy = true;
    sendBtn.disabled = true;
    input.value = "";

    await appendMessage("user", q);
    history.push({ role: "user", text: q });

    const cfg = loadConfig();
    let result;
    const useExternal =
      (cfg.provider === "gemini" && cfg.apiKey.trim()) ||
      (cfg.provider === "openai" && cfg.endpoint.trim());

    if (useExternal) {
      try {
        result = await callExternalLlm(cfg, history.slice(0, -1), q);
      } catch (err) {
        const fallback = runLocalRag(q);
        result = {
          text: `[External LLM unavailable: ${err.message}. Falling back to Local RAG]\n\n${fallback.text}`,
          action: fallback.action
        };
      }
    } else {
      result = runLocalRag(q);
    }

    history.push({ role: "assistant", text: result.text });
    await appendMessage("assistant", result.text, { stream: true, action: result.action });

    isBusy = false;
    sendBtn.disabled = false;
    input.focus();
  }

  fab.addEventListener("click", () => toggleDrawer());
  if (heroAskBtn) heroAskBtn.addEventListener("click", () => toggleDrawer(true));
  if (closeBtn) closeBtn.addEventListener("click", () => toggleDrawer(false));
  if (clearBtn) clearBtn.addEventListener("click", showWelcome);

  if (gearBtn && settingsBox) {
    gearBtn.addEventListener("click", () => {
      const open = settingsBox.classList.toggle("open");
      gearBtn.setAttribute("aria-expanded", String(open));
    });
  }

  if (providerSel) {
    providerSel.addEventListener("change", () => {
      syncSettingsUI({
        provider: providerSel.value,
        endpoint: endpointInp.value,
        model: modelInp.value,
        apiKey: keyInp.value
      });
    });
  }

  if (saveCfgBtn) {
    saveCfgBtn.addEventListener("click", () => {
      const cfg = {
        provider: providerSel.value,
        endpoint: endpointInp.value.trim(),
        model: modelInp.value.trim(),
        apiKey: keyInp.value.trim()
      };
      saveConfig(cfg);
      syncSettingsUI(cfg);
      settingsBox.classList.remove("open");
      gearBtn.setAttribute("aria-expanded", "false");
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleQuery(input.value);
  });

  promptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      handleQuery(chip.dataset.prompt || chip.textContent);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      toggleDrawer(false);
    }
  });

  syncSettingsUI(loadConfig());
  showWelcome();
})();
