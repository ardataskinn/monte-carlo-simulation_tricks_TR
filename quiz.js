const QUIZ_METHODS = [
  {
    id: "poisson_carpim",
    label: "Poisson — Çarpım metodu",
    file: "carpim_metodu.m",
    lines: [
      "p = 1;",
      "sayi = 0;",
      "L = exp(-lambda);",
      "while p > L",
      "    p = p * rand;",
      "    sayi = sayi + 1;",
      "end",
      "sayi = sayi - 1;"
    ],
    blanks: [
      {
        line: 3,
        mask: "while p > L",
        choices: ["while p > L", "while U >= F", "while sayi < 0", "while p < L"]
      },
      {
        line: 4,
        mask: "p = p * rand;",
        choices: ["p = p * rand;", "F = F + exp(-lambda) * (lambda^sayi) / gamma(sayi + 1);", "U = rand;", "p = rand();"]
      },
      {
        line: 2,
        mask: "L = exp(-lambda);",
        choices: ["L = exp(-lambda);", "F = exp(-lambda);", "L = lambda;", "L = log(lambda);"]
      }
    ]
  },
  {
    id: "poisson_cdf",
    label: "Poisson — Kümülatif (CDF)",
    file: "kumulatif_metodu.m",
    lines: [
      "U = rand;",
      "sayi = 0;",
      "F = exp(-lambda);",
      "while U >= F",
      "    sayi = sayi + 1;",
      "    F = F + exp(-lambda) * (lambda^sayi) / gamma(sayi + 1);",
      "end"
    ],
    blanks: [
      {
        line: 3,
        mask: "while U >= F",
        choices: ["while U >= F", "while p > L", "while sayi < 0", "while F > U"]
      },
      {
        line: 5,
        mask: "F = F + exp(-lambda) * (lambda^sayi) / gamma(sayi + 1);",
        choices: [
          "F = F + exp(-lambda) * (lambda^sayi) / gamma(sayi + 1);",
          "p = p * rand;",
          "F = exp(-lambda);",
          "sayi = round(lambda + sqrt(lambda) * Z);"
        ]
      },
      {
        line: 2,
        mask: "F = exp(-lambda);",
        choices: ["F = exp(-lambda);", "L = exp(-lambda);", "F = lambda;", "U = exp(-lambda);"]
      }
    ]
  },
  {
    id: "poisson_normal",
    label: "Poisson — Normal yaklaşım",
    file: "normal_yaklasim.m",
    lines: [
      "U1 = rand;",
      "U2 = rand;",
      "Z = sqrt(-2 * log(U1)) * cos(-2 * pi * U2);",
      "sayi = round(lambda + sqrt(lambda) * Z);",
      "if sayi < 0",
      "    sayi = 0;",
      "end"
    ],
    blanks: [
      {
        line: 2,
        mask: "Z = sqrt(-2 * log(U1)) * cos(-2 * pi * U2);",
        choices: [
          "Z = sqrt(-2 * log(U1)) * cos(-2 * pi * U2);",
          "Z = log(U1) * sin(U2);",
          "Z = rand * lambda;",
          "Z = exp(-lambda);"
        ]
      },
      {
        line: 3,
        mask: "sayi = round(lambda + sqrt(lambda) * Z);",
        choices: [
          "sayi = round(lambda + sqrt(lambda) * Z);",
          "sayi = sayi - 1;",
          "sayi = sum((-1/lambda) * log(rand(alfa, 1)));",
          "sayi = F + exp(-lambda);"
        ]
      },
      {
        line: 4,
        mask: "if sayi < 0",
        choices: ["if sayi < 0", "while U >= F", "while p > L", "if lambda < 30"]
      }
    ]
  },
  {
    id: "exponential",
    label: "Üstel — Ters dönüşüm",
    file: "ustel.m",
    lines: ["X = -(1/lambda) * log(rand);"],
    blanks: [
      {
        line: 0,
        mask: "X = -(1/lambda) * log(rand);",
        choices: [
          "X = -(1/lambda) * log(rand);",
          "X = sum((-1/lambda) * log(rand(alfa, 1)));",
          "X = mu + (Z * sigma);",
          "X = round(lambda + sqrt(lambda) * Z);"
        ]
      }
    ]
  },
  {
    id: "gamma",
    label: "Gamma — Üstel toplamı",
    file: "gamma.m",
    lines: ["X = sum((-1/lambda) * log(rand(alfa, 1)));"],
    blanks: [
      {
        line: 0,
        mask: "X = sum((-1/lambda) * log(rand(alfa, 1)));",
        choices: [
          "X = sum((-1/lambda) * log(rand(alfa, 1)));",
          "X = -(1/lambda) * log(rand);",
          "X = mu + (Z * sigma);",
          "X = exp(-lambda) * rand;"
        ]
      }
    ]
  },
  {
    id: "normal",
    label: "Normal — Box-Muller",
    file: "normal.m",
    lines: [
      "U1 = rand;",
      "U2 = rand;",
      "Z = sqrt(-2 * log(U1)) * cos(-2 * pi * U2);",
      "X = mu + (Z * sigma);"
    ],
    blanks: [
      {
        line: 2,
        mask: "Z = sqrt(-2 * log(U1)) * cos(-2 * pi * U2);",
        choices: [
          "Z = sqrt(-2 * log(U1)) * cos(-2 * pi * U2);",
          "Z = log(U1) + rand;",
          "Z = exp(-lambda);",
          "Z = lambda^sayi / gamma(sayi + 1);"
        ]
      },
      {
        line: 3,
        mask: "X = mu + (Z * sigma);",
        choices: [
          "X = mu + (Z * sigma);",
          "X = -(1/lambda) * log(rand);",
          "X = round(lambda + sqrt(lambda) * Z);",
          "X = sum((-1/lambda) * log(rand(alfa, 1)));"
        ]
      }
    ]
  }
];

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

function uniqueChoices(correct, pool, count) {
  const out = [correct];
  const shuffled = shuffle(pool.filter((x) => x !== correct));
  for (let i = 0; i < shuffled.length && out.length < count; i += 1) {
    if (!out.includes(shuffled[i])) out.push(shuffled[i]);
  }
  while (out.length < count) {
    const extra = QUIZ_METHODS.flatMap((m) => m.blanks.map((b) => b.mask)).filter((x) => !out.includes(x));
    const pick = extra[Math.floor(Math.random() * extra.length)];
    if (pick && !out.includes(pick)) out.push(pick);
  }
  return shuffle(out);
}

function buildDistractorPool(method) {
  const labels = QUIZ_METHODS.map((m) => m.label);
  if (method.id.startsWith("poisson_")) {
    const poisson = QUIZ_METHODS.filter((m) => m.id.startsWith("poisson_") && m.id !== method.id).map((m) => m.label);
    const rest = QUIZ_METHODS.filter((m) => !m.id.startsWith("poisson_")).map((m) => m.label);
    return poisson.concat(poisson, rest);
  }
  if (method.id === "exponential" || method.id === "gamma") {
    return labels.filter((l) => l !== method.label && (l.includes("Üstel") || l.includes("Gamma") || l.includes("Normal")));
  }
  return labels.filter((l) => l !== method.label);
}

function pickIdentifyQuestion() {
  const method = QUIZ_METHODS[Math.floor(Math.random() * QUIZ_METHODS.length)];
  const options = uniqueChoices(method.label, buildDistractorPool(method), 4);
  return {
    type: "identify",
    method,
    options,
    answer: method.label
  };
}

function pickFillQuestion() {
  const pool = [];
  QUIZ_METHODS.forEach((method) => {
    method.blanks.forEach((blank, blankIndex) => {
      pool.push({ method, blank, blankIndex });
    });
  });
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const { method, blank } = pick;
  const options = uniqueChoices(blank.mask, blank.choices, 4);
  const displayLines = method.lines.map((line, idx) => {
    if (idx === blank.line) {
      return line.replace(blank.mask, "▓▓▓ BOŞLUK ▓▓▓");
    }
    return line;
  });
  return {
    type: "fill",
    method,
    displayLines,
    options,
    answer: blank.mask
  };
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderTerminalCode(lines, highlightBlank) {
  return lines
    .map((line) => {
      const safe = escapeHtml(line);
      if (highlightBlank && line.includes("▓▓▓")) {
        return safe.replace("▓▓▓ BOŞLUK ▓▓▓", '<span class="quiz-gap">▓▓▓ BOŞLUK ▓▓▓</span>');
      }
      return safe;
    })
    .join("\n");
}

function initQuiz() {
  const identifyPanel = document.getElementById("quiz-identify");
  const fillPanel = document.getElementById("quiz-fill");
  if (!identifyPanel || !fillPanel) return;

  const state = {
    identify: { correct: 0, total: 0, current: null, answered: false },
    fill: { correct: 0, total: 0, current: null, answered: false }
  };

  function updateScore(type) {
    const s = state[type];
    const el = document.getElementById(type === "identify" ? "quiz-identify-score" : "quiz-fill-score");
    if (el) {
      const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
      el.textContent = "Skor: " + s.correct + " / " + s.total + " (" + pct + "%)";
    }
  }

  function showFeedback(panel, ok, answerText) {
    const fb = panel.querySelector(".quiz-feedback");
    fb.className = "quiz-feedback " + (ok ? "ok" : "bad");
    fb.textContent = ok ? "Doğru!" : "Yanlış. Doğru cevap: " + answerText;
    fb.hidden = false;
  }

  function renderIdentify() {
    const panel = identifyPanel;
    state.identify.current = pickIdentifyQuestion();
    state.identify.answered = false;
    const q = state.identify.current;
    panel.querySelector(".quiz-terminal-label").textContent = "MATLAB — " + q.method.file;
    panel.querySelector(".quiz-terminal-code").innerHTML =
      '<span class="prompt">&gt;&gt; </span>' + renderTerminalCode(q.method.lines, false);
    const opts = panel.querySelector(".quiz-options");
    opts.innerHTML = "";
    panel.querySelector(".quiz-feedback").hidden = true;
    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        if (state.identify.answered) return;
        state.identify.answered = true;
        state.identify.total += 1;
        const ok = opt === q.answer;
        if (ok) state.identify.correct += 1;
        updateScore("identify");
        opts.querySelectorAll(".quiz-opt").forEach((b) => {
          b.disabled = true;
          if (b.textContent === q.answer) b.classList.add("reveal-ok");
          else if (b === btn && !ok) b.classList.add("reveal-bad");
        });
        showFeedback(panel, ok, q.answer);
      });
      opts.appendChild(btn);
    });
  }

  function renderFill() {
    const panel = fillPanel;
    state.fill.current = pickFillQuestion();
    state.fill.answered = false;
    const q = state.fill.current;
    panel.querySelector(".quiz-terminal-label").textContent = "MATLAB — " + q.method.file;
    panel.querySelector(".quiz-terminal-code").innerHTML =
      '<span class="prompt">&gt;&gt; </span>' + renderTerminalCode(q.displayLines, true);
    const opts = panel.querySelector(".quiz-options");
    opts.innerHTML = "";
    panel.querySelector(".quiz-feedback").hidden = true;
    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt quiz-opt-code";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        if (state.fill.answered) return;
        state.fill.answered = true;
        state.fill.total += 1;
        const ok = opt === q.answer;
        if (ok) state.fill.correct += 1;
        updateScore("fill");
        opts.querySelectorAll(".quiz-opt").forEach((b) => {
          b.disabled = true;
          if (b.textContent === q.answer) b.classList.add("reveal-ok");
          else if (b === btn && !ok) b.classList.add("reveal-bad");
        });
        showFeedback(panel, ok, q.answer);
      });
      opts.appendChild(btn);
    });
  }

  document.getElementById("quiz-identify-next").addEventListener("click", renderIdentify);
  document.getElementById("quiz-fill-next").addEventListener("click", renderFill);

  renderIdentify();
  renderFill();
}
