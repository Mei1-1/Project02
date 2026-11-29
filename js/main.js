/* =========================================================
   1. Dark Mode Toggle (all pages)
   ========================================================= */
const themeBtn = document.querySelector("#themeBtn");

// Toggle light and dark Bootstrap 6 theme
function toggleTheme() {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(goDark));
}

if (themeBtn) {
  themeBtn.addEventListener("click", toggleTheme);
}

/* =========================================================
   2. Dynamic Cards, Filter, Search, Save & Dialog (index.html)
   ========================================================= */
const projectList = document.querySelector("#projectList");
const savedCount = document.querySelector("#savedCount");
const countEl = document.querySelector("#count");
const searchBox = document.querySelector("#searchBox");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectDialog = document.querySelector("#projectDialog");

const savedIds = [];
let activeCategory = "All";
let query = "";

// Build HTML markup for a single project card from data.js
function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <img src="${item.image}" class="card-img-top w-100 project-card-img" alt="Placeholder preview for ${item.title}">
        <div class="card-body d-flex flex-column">
          <div class="card-meta-row">
            <span>${item.category}</span>
            <span>${item.year}</span>
          </div>
          <h3 class="card-title h5">${item.title}</h3>
          <p class="card-text">${item.description}</p>
          <div class="d-flex gap-2 mt-auto pt-2">
            <button type="button" class="btn-subtle theme-secondary details-btn" data-id="${item.id}">Details</button>
            <button type="button" class="btn-solid theme-primary save-btn${isSaved ? " is-saved" : ""}" data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
          </div>
        </div>
      </article>
    </div>`;
}

// Render filtered project cards and update the live result count
function renderProjects(list) {
  if (list.length === 0) {
    projectList.innerHTML = `<p class="col-12">No results match your search.</p>`;
  } else {
    projectList.innerHTML = list.map(cardHTML).join("");
  }
  if (countEl) {
    countEl.textContent = `Showing ${list.length} of ${projects.length} items`;
  }
}

// Filter projects by active category and search query, then re-render
function updateProjects() {
  const shown = projects.filter(
    (item) =>
      (activeCategory === "All" || item.category === activeCategory) &&
      (item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)),
  );
  renderProjects(shown);
}

// Populate and open the Bootstrap 6 details dialog for a selected project
function openProjectDialog(id) {
  const item = projects.find((p) => p.id === id);
  if (!item || !projectDialog) return;

  document.querySelector("#dialogTitle").textContent = item.title;
  document.querySelector("#dialogMeta").textContent = `${item.category} · ${item.year} · ${item.tools}`;
  document.querySelector("#dialogBody").textContent = item.description;
  projectDialog.showModal();
}

// Toggle saved state for a project card and update the navbar counter
function toggleSaved(btn) {
  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");
  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", String(isSaved));

  if (isSaved) {
    if (!savedIds.includes(id)) savedIds.push(id);
  } else {
    const idx = savedIds.indexOf(id);
    if (idx !== -1) savedIds.splice(idx, 1);
  }

  if (savedCount) {
    savedCount.textContent = String(savedIds.length);
  }
}

if (projectList && typeof projects !== "undefined") {
  updateProjects();

  projectList.addEventListener("click", (event) => {
    const saveBtn = event.target.closest(".save-btn");
    if (saveBtn) {
      toggleSaved(saveBtn);
      return;
    }

    const detailsBtn = event.target.closest(".details-btn");
    if (detailsBtn) {
      openProjectDialog(Number(detailsBtn.dataset.id));
    }
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      filterButtons.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle("is-active", isActive);
        other.setAttribute("aria-pressed", String(isActive));
      });
      updateProjects();
    });
  });

  if (searchBox) {
    searchBox.addEventListener("input", (event) => {
      query = event.target.value.trim().toLowerCase();
      updateProjects();
    });
  }
}

/* =========================================================
   3. Read More / Show Less Toggle (detail.html)
   ========================================================= */
const readMoreBtn = document.querySelector("#readMoreBtn");
const moreNotes = document.querySelector("#moreNotes");

// Expand or collapse extra notes on the details page
function toggleReadMore() {
  const isHidden = moreNotes.classList.toggle("d-none");
  readMoreBtn.textContent = isHidden ? "Read more" : "Show less";
  readMoreBtn.setAttribute("aria-expanded", String(!isHidden));
}

if (readMoreBtn && moreNotes) {
  readMoreBtn.addEventListener("click", toggleReadMore);
}

/* =========================================================
   4. Contact Form Validation & Character Counter (contact.html)
   ========================================================= */
const contactForm = document.querySelector("#contactForm");
const messageInput = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

// Update live char counter
function updateCharCount() {
  const max = messageInput.getAttribute("maxlength") || 500;
  charCount.textContent = `${messageInput.value.length} / ${max} characters`;
}

// Show validation error msg
function showError(input, message) {
  input.classList.add("is-invalid");
  const feedback = document.querySelector(`#${input.id}Feedback`);
  if (feedback) feedback.textContent = message;
}

// Clear validation error state on a field
function clearError(input) {
  input.classList.remove("is-invalid");
  const feedback = document.querySelector(`#${input.id}Feedback`);
  if (feedback) feedback.textContent = "";
}

// Check validation for a single required field
function checkField(input) {
  clearError(input);
  if (input.validity.valueMissing) {
    const msg = input.type === "checkbox" ? "Tick this box to continue." : "This field is required.";
    showError(input, msg);
    return false;
  }
  if (input.validity.typeMismatch) {
    showError(input, "Enter a valid email address.");
    return false;
  }
  if (input.validity.tooShort) {
    showError(input, `Enter at least ${input.minLength} characters.`);
    return false;
  }
  return true;
}

if (messageInput && charCount) {
  updateCharCount();
  messageInput.addEventListener("input", updateCharCount);
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let allGood = true;

    contactForm.querySelectorAll("[required]").forEach((field) => {
      if (!checkField(field)) allGood = false;
    });

    if (!allGood) {
      contactForm.querySelector(".is-invalid").focus();
      return;
    }

    const firstName = document.querySelector("#firstName");
    const confirmBox = document.querySelector("#confirmBox");
    confirmBox.textContent = `Thanks, ${firstName.value}! Your message has been sent.`;
    confirmBox.classList.remove("d-none");
    contactForm.reset();
    if (messageInput && charCount) updateCharCount();
  });

  contactForm.addEventListener("input", (event) => {
    if (event.target.classList.contains("is-invalid")) {
      checkField(event.target);
    }
  });

  contactForm.addEventListener("change", (event) => {
    if (event.target.classList.contains("is-invalid")) {
      checkField(event.target);
    }
  });
}
