document.addEventListener("DOMContentLoaded", () => {
  initContactFormLab11();
  initCompetenciesLab12();
});

function initContactFormLab11() {
  const form = document.getElementById("cv-contact-form");
  if (!form) return;

  const firstNameInput = document.getElementById("firstName");
  const lastNameInput = document.getElementById("lastName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const addressInput = document.getElementById("address");
  const rating1Input = document.getElementById("rating1");
  const rating2Input = document.getElementById("rating2");
  const rating3Input = document.getElementById("rating3");
  const submitBtn = document.getElementById("submitBtn");
  const clearBtn = document.getElementById("clearBtn");
  const resultBox = document.getElementById("form-result");
  const outputFields = document.getElementById("form-output-fields");
  const averageOutput = document.getElementById("form-average-output");

  const lettersOnlyRegex = /^[A-Za-zĄČĘĖĮŠŲŪŽąčęėįšųūž\s-]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldState(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (!message) {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
      if (errorEl) errorEl.textContent = "";
      return true;
    }
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    if (errorEl) errorEl.textContent = message;
    return false;
  }

  function clearFieldState(input, errorId) {
    const errorEl = document.getElementById(errorId);
    input.classList.remove("is-valid", "is-invalid");
    if (errorEl) errorEl.textContent = "";
  }

  function formatLithuanianPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");
    if (digits.startsWith("370")) {
      digits = digits.slice(3);
    }
    if (digits.startsWith("8")) {
      digits = digits.slice(1);
    }
    digits = digits.slice(0, 8);
    if (digits.length === 0) return "";
    if (digits.length <= 3) return `+370 ${digits}`;
    return `+370 ${digits.slice(0, 3)} ${digits.slice(3)}`;
  }

  function validateFirstName() {
    const val = firstNameInput.value.trim();
    if (!val) return setFieldState(firstNameInput, "err-firstName", "Vardas yra privalomas.");
    if (!lettersOnlyRegex.test(val)) {
      return setFieldState(firstNameInput, "err-firstName", "Vardą gali sudaryti tik raidės.");
    }
    return setFieldState(firstNameInput, "err-firstName", "");
  }

  function validateLastName() {
    const val = lastNameInput.value.trim();
    if (!val) return setFieldState(lastNameInput, "err-lastName", "Pavardė yra privaloma.");
    if (!lettersOnlyRegex.test(val)) {
      return setFieldState(lastNameInput, "err-lastName", "Pavardę gali sudaryti tik raidės.");
    }
    return setFieldState(lastNameInput, "err-lastName", "");
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) return setFieldState(emailInput, "err-email", "El. paštas yra privalomas.");
    if (!emailRegex.test(val)) {
      return setFieldState(emailInput, "err-email", "Įveskite tinkamą el. pašto adresą.");
    }
    return setFieldState(emailInput, "err-email", "");
  }

  function validatePhone() {
    const formatted = formatLithuanianPhone(phoneInput.value);
    phoneInput.value = formatted;
    const phoneRegex = /^\+370 6\d{2} \d{5}$/;
    if (!formatted) {
      return setFieldState(phoneInput, "err-phone", "Telefono numeris yra privalomas.");
    }
    if (!phoneRegex.test(formatted)) {
      return setFieldState(phoneInput, "err-phone", "Formatas turi būti +370 6xx xxxxx.");
    }
    return setFieldState(phoneInput, "err-phone", "");
  }

  function validateAddress() {
    const val = addressInput.value.trim();
    if (!val) return setFieldState(addressInput, "err-address", "Adresas yra privalomas.");
    return setFieldState(addressInput, "err-address", "");
  }

  function validateRating(input, errorId, label) {
    const raw = input.value.trim();
    if (raw === "") return setFieldState(input, errorId, `${label} yra privalomas.`);
    const num = Number(raw);
    if (!Number.isInteger(num) || num < 1 || num > 10) {
      return setFieldState(input, errorId, "Reikšmė turi būti sveikas skaičius nuo 1 iki 10.");
    }
    return setFieldState(input, errorId, "");
  }

  function isFormValid() {
    const v1 = validateFirstName();
    const v2 = validateLastName();
    const v3 = validateEmail();
    const v4 = validatePhone();
    const v5 = validateAddress();
    const v6 = validateRating(rating1Input, "err-rating1", "1 klausimas");
    const v7 = validateRating(rating2Input, "err-rating2", "2 klausimas");
    const v8 = validateRating(rating3Input, "err-rating3", "3 klausimas");
    return v1 && v2 && v3 && v4 && v5 && v6 && v7 && v8;
  }

  function updateSubmitButtonState() {
    const hasEmptyRequired =
      !firstNameInput.value.trim() ||
      !lastNameInput.value.trim() ||
      !emailInput.value.trim() ||
      !phoneInput.value.trim() ||
      !addressInput.value.trim() ||
      !rating1Input.value.trim() ||
      !rating2Input.value.trim() ||
      !rating3Input.value.trim();

    const hasAnyInvalidClass = form.querySelector(".is-invalid") !== null;
    submitBtn.disabled = hasEmptyRequired || hasAnyInvalidClass;
  }

  firstNameInput.addEventListener("input", () => {
    validateFirstName();
    updateSubmitButtonState();
  });

  lastNameInput.addEventListener("input", () => {
    validateLastName();
    updateSubmitButtonState();
  });

  emailInput.addEventListener("input", () => {
    validateEmail();
    updateSubmitButtonState();
  });

  phoneInput.addEventListener("input", () => {
    validatePhone();
    updateSubmitButtonState();
  });

  addressInput.addEventListener("input", () => {
    validateAddress();
    updateSubmitButtonState();
  });

  rating1Input.addEventListener("input", () => {
    validateRating(rating1Input, "err-rating1", "1 klausimas");
    updateSubmitButtonState();
  });

  rating2Input.addEventListener("input", () => {
    validateRating(rating2Input, "err-rating2", "2 klausimas");
    updateSubmitButtonState();
  });

  rating3Input.addEventListener("input", () => {
    validateRating(rating3Input, "err-rating3", "3 klausimas");
    updateSubmitButtonState();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!isFormValid()) {
      updateSubmitButtonState();
      return;
    }

    const r1 = Number(rating1Input.value);
    const r2 = Number(rating2Input.value);
    const r3 = Number(rating3Input.value);
    const average = ((r1 + r2 + r3) / 3).toFixed(1);

    const formDataObj = {
      vardas: firstNameInput.value.trim(),
      pavarde: lastNameInput.value.trim(),
      elPastas: emailInput.value.trim(),
      telefonas: phoneInput.value.trim(),
      adresas: addressInput.value.trim(),
      vertinimas1: r1,
      vertinimas2: r2,
      vertinimas3: r3,
      vidurkis: Number(average)
    };

    console.log(formDataObj);

    outputFields.innerHTML = `
      <div><strong>Vardas:</strong> ${formDataObj.vardas}</div>
      <div><strong>Pavardė:</strong> ${formDataObj.pavarde}</div>
      <div><strong>El. paštas:</strong> ${formDataObj.elPastas}</div>
      <div><strong>Tel. Numeris:</strong> ${formDataObj.telefonas}</div>
      <div><strong>Adresas:</strong> ${formDataObj.adresas}</div>
      <div><strong>1 klausimas (1–10):</strong> ${formDataObj.vertinimas1}</div>
      <div><strong>2 klausimas (1–10):</strong> ${formDataObj.vertinimas2}</div>
      <div><strong>3 klausimas (1–10):</strong> ${formDataObj.vertinimas3}</div>
    `;

    averageOutput.textContent = `${formDataObj.vardas} ${formDataObj.pavarde}: ${average}`;
    resultBox.style.display = "block";
    submitBtn.disabled = false;
  });

  clearBtn.addEventListener("click", () => {
    form.reset();
    clearFieldState(firstNameInput, "err-firstName");
    clearFieldState(lastNameInput, "err-lastName");
    clearFieldState(emailInput, "err-email");
    clearFieldState(phoneInput, "err-phone");
    clearFieldState(addressInput, "err-address");
    clearFieldState(rating1Input, "err-rating1");
    clearFieldState(rating2Input, "err-rating2");
    clearFieldState(rating3Input, "err-rating3");

    outputFields.innerHTML = "";
    averageOutput.textContent = "";
    resultBox.style.display = "none";
    submitBtn.disabled = true;
  });
}

function initCompetenciesLab12() {
  const boardEl = document.getElementById("kanban-board");
  if (!boardEl) return;

  const STORAGE_KEY = "cv_competencies_lab12_v1";

  const defaultSkills = [
    { id: "s1", name: "C / C++ duomenų struktūros", status: "Atlikta", xp: 60 },
    { id: "s2", name: "HTML5 ir CSS3 maketavimas", status: "Atlikta", xp: 50 },
    { id: "s3", name: "JavaScript ir DOM valdymas", status: "Mokomasi", xp: 60 },
    { id: "s4", name: "Oracle SQL duomenų bazės", status: "Atlikta", xp: 55 },
    { id: "s5", name: "MATLAB signalų analizė", status: "Mokomasi", xp: 45 },
    { id: "s6", name: "Git ir GitHub darbas", status: "Atlikta", xp: 40 },
    { id: "s7", name: "VHDL ir FPGA logika", status: "Planuojama", xp: 40 }
  ];

  function loadSkills() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("LocalStorage klaida:", e);
    }
    return defaultSkills.map((item) => ({ ...item }));
  }

  function saveSkills(skillsList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(skillsList));
  }

  let skills = loadSkills();

  function calculateTotalXp(skillsList) {
    return skillsList
      .filter((item) => item.status === "Atlikta")
      .reduce((sum, item) => sum + item.xp, 0);
  }

  function getLevelAndRank(xp) {
    if (xp >= 300) {
      return { level: 4, rank: "Profesionalas", minXp: 300, maxXp: 300 };
    }
    if (xp >= 150) {
      return { level: 3, rank: "Specialistas", minXp: 150, maxXp: 299 };
    }
    if (xp >= 50) {
      return { level: 2, rank: "Praktikantas", minXp: 50, maxXp: 149 };
    }
    return { level: 1, rank: "Pradedantysis", minXp: 0, maxXp: 49 };
  }

  function calculateProgressPercent(xp, levelInfo) {
    if (levelInfo.level === 4) return 100;
    const span = levelInfo.maxXp - levelInfo.minXp + 1;
    const currentInLevel = xp - levelInfo.minXp;
    const pct = Math.max(0, Math.min(100, (currentInLevel / span) * 100));
    return Math.round(pct);
  }

  function renderKanbanCards() {
    const colPlanuojama = document.getElementById("col-planuojama");
    const colMokomasi = document.getElementById("col-mokomasi");
    const colAtlikta = document.getElementById("col-atlikta");

    colPlanuojama.innerHTML = "";
    colMokomasi.innerHTML = "";
    colAtlikta.innerHTML = "";

    const statuses = ["Planuojama", "Mokomasi", "Atlikta"];

    skills.forEach((skill) => {
      const card = document.createElement("div");
      card.className = "p-3 border rounded bg-white shadow-sm";

      const title = document.createElement("div");
      title.className = "fw-semibold mb-1";
      title.textContent = skill.name;

      const xpBadge = document.createElement("div");
      xpBadge.className = "small text-muted mb-2";
      xpBadge.textContent = `${skill.xp} XP`;

      const select = document.createElement("select");
      select.className = "form-select form-select-sm";
      select.setAttribute("aria-label", `Būsena: ${skill.name}`);

      statuses.forEach((st) => {
        const option = document.createElement("option");
        option.value = st;
        option.textContent = st;
        if (skill.status === st) option.selected = true;
        select.appendChild(option);
      });

      select.addEventListener("change", (e) => {
        skill.status = e.target.value;
        saveSkills(skills);
        updateModuleUI();
      });

      card.appendChild(title);
      card.appendChild(xpBadge);
      card.appendChild(select);

      if (skill.status === "Planuojama") colPlanuojama.appendChild(card);
      else if (skill.status === "Mokomasi") colMokomasi.appendChild(card);
      else colAtlikta.appendChild(card);
    });
  }

  function updateAvatarByLevel(level) {
    const avatarImg = document.getElementById("character-avatar");
    if (!avatarImg) return;

    if (level === 1) {
      avatarImg.src = "assets/img/avatar-lvl1.svg";
    } else if (level === 2) {
      avatarImg.src = "assets/img/avatar-lvl2.svg";
    } else if (level === 3) {
      avatarImg.src = "assets/img/avatar-lvl3.svg";
    } else {
      avatarImg.src = "assets/img/avatar-lvl4.svg";
    }
  }

  function renderAchievements(completedCount, level) {
    const container = document.getElementById("achievements-container");
    if (!container) return;

    const achievements = [
      {
        title: "Įgūdžių atradėjas",
        desc: "Atrakinamas atlikus bent 1 įgūdį",
        unlocked: completedCount >= 1
      },
      {
        title: "Įgūdžių meistras",
        desc: "Atrakinamas atlikus bent 4 įgūdžius",
        unlocked: completedCount >= 4
      },
      {
        title: "Įgūdžių ekspertas",
        desc: "Atrakinamas pasiekus 4 lygį",
        unlocked: level >= 4
      }
    ];

    container.innerHTML = "";
    achievements.forEach((ach) => {
      const col = document.createElement("div");
      col.className = "col-md-4";

      const box = document.createElement("div");
      box.className = ach.unlocked
        ? "p-3 border border-success rounded bg-success-subtle h-100"
        : "p-3 border rounded bg-light opacity-50 h-100";

      const statusText = ach.unlocked ? "ATRAKINTA" : "NEATRAKINTA";
      box.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-1">
          <strong>${ach.title}</strong>
          <span class="badge ${ach.unlocked ? "bg-success" : "bg-secondary"}">${statusText}</span>
        </div>
        <div class="small text-muted">${ach.desc}</div>
      `;

      col.appendChild(box);
      container.appendChild(col);
    });
  }

  function updateModuleUI() {
    renderKanbanCards();

    const totalXp = calculateTotalXp(skills);
    const levelInfo = getLevelAndRank(totalXp);
    const progressPct = calculateProgressPercent(totalXp, levelInfo);

    const totalSkills = skills.length;
    const completedSkills = skills.filter((s) => s.status === "Atlikta").length;
    const completedPct = totalSkills > 0 ? Math.round((completedSkills / totalSkills) * 100) : 0;

    document.getElementById("rank-display").textContent = levelInfo.rank;
    document.getElementById("level-display").textContent = `Lygis: ${levelInfo.level}`;
    document.getElementById("xp-display").textContent = `Patirties taškai: ${totalXp} XP`;

    const bar = document.getElementById("xp-progress-bar");
    const label = document.getElementById("progress-label");
    bar.style.width = `${progressPct}%`;
    bar.textContent = `${progressPct}%`;
    label.textContent = `${progressPct}%`;

    document.getElementById("stat-total").textContent = String(totalSkills);
    document.getElementById("stat-completed").textContent = String(completedSkills);
    document.getElementById("stat-percent").textContent = `${completedPct}%`;

    updateAvatarByLevel(levelInfo.level);
    renderAchievements(completedSkills, levelInfo.level);
  }

  const resetBtn = document.getElementById("reset-skills-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      skills = defaultSkills.map((item) => ({ ...item }));
      saveSkills(skills);
      updateModuleUI();
    });
  }

  updateModuleUI();
}
