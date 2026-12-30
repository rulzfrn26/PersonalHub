const HASH_KEY = "hp_password_hash";
const EMAIL_KEY = "hp_owner_email";
const SESSION_KEY = "hp_is_logged_in";
const SIDEBAR_KEY = "hp_sidebar_hidden";
const STUDENT_TREE_KEY = "hp_student_tree_v2";
const STUDENT_INFO_KEY = "hp_student_info_v1";
const ID_CARD_KEY = "hp_id_card_file_id";
const PROFILE_PHOTO_KEY = "hp_profile_photo_file_id";
const CARD_STYLE_KEY = "hp_id_card_style_v1";
const FINANCE_KEY = "hp_finance_records_v1";
const ACCOUNTS_KEY = "hp_accounts_v1";

const LOCKED_ID_CARD_SRC = "MatricCard.jpg";
const LOCKED_PROFILE_PHOTO_SRC = "locked-profile-photo.jpg";
const DEFAULT_AVATAR_SRC = "avatar.jpg"; // Tukar ke "PersonalHub-logo.jpg" jika tidak guna fail avatar.jpg

const DB_NAME = "PersonalHubFilesDB";
const FILE_STORE = "files";

const SUPABASE_URL = "https://jcxrbalmgrlsibaplpcg.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_7Yz9rRAVJqOsYCpk35WRqQ_o4HklICO";

const supabaseClient =
  window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

const loginScreen = document.getElementById("login-screen");
const dashboardScreen = document.getElementById("dashboard-screen");
const authSubtitle = document.getElementById("auth-subtitle");
const authForm = document.getElementById("auth-form");
const ownerEmail = document.getElementById("owner-email");
const passwordInput = document.getElementById("password-input");
const confirmPasswordGroup = document.getElementById("confirm-password-group");
const confirmPasswordInput = document.getElementById("confirm-password-input");
const togglePasswordBtn = document.getElementById("toggle-password-btn");
const authBtn = document.getElementById("auth-btn");
const authError = document.getElementById("auth-error");
const toggleSetupBtn = document.getElementById("toggle-setup-btn");
const resetPassBtn = document.getElementById("reset-pass-btn");
const logoutBtn = document.getElementById("logout-btn");

const exportBackupBtn = document.getElementById("export-backup-btn");
const importBackupBtn = document.getElementById("import-backup-btn");
const importBackupInput = document.getElementById("import-backup-input");

const toggleSidebarBtn = document.getElementById("toggle-sidebar-btn");
const reopenSidebarBtn = document.getElementById("reopen-sidebar-btn");
const studentCollapseBtn = document.getElementById("student-collapse-btn");
const studentTreeWrap = document.getElementById("student-tree-wrap");

const navButtons = document.querySelectorAll(".nav-btn");
const tabPanels = {
  student: document.getElementById("tab-student"),
  finance: document.getElementById("tab-finance"),
  accounts: document.getElementById("tab-accounts"),
};

/* Student Information DOM */
const profileTriggerBtn = document.getElementById("profile-trigger-btn");
const sidebarAvatarEl = document.getElementById("sidebar-avatar");
const studentInfoView = document.getElementById("student-info-view");
const studentFoldersView = document.getElementById("student-folders-view");
const foldersProgramEl = document.querySelector("#student-folders-view .panel-head .muted");
const editInfoBtn = document.getElementById("edit-info-btn");
const openFoldersBtn = document.getElementById("open-folders-btn");
const backToInfoBtn = document.getElementById("back-to-info-btn");
const studentInfoForm = document.getElementById("student-info-form");
const cancelInfoBtn = document.getElementById("cancel-info-btn");
const profilePhotoInput = document.getElementById("profile-photo-input");
const removeProfilePhotoBtn = document.getElementById("remove-profile-photo-btn");
const idCardPreview = document.getElementById("id-card-preview");
const idCardInput = document.getElementById("id-card-input");
const idCardImg = document.getElementById("id-card-img");
const idCardPlaceholder = document.getElementById("id-card-placeholder");
const cardWidthInput = document.getElementById("card-width-input");
const cardHeightInput = document.getElementById("card-height-input");
const cardFitSelect = document.getElementById("card-fit-select");
const removeCardBtn = document.getElementById("remove-card-btn");

const sidebarNameEl = document.getElementById("sidebar-name");
const sidebarMatricEl = document.getElementById("sidebar-matric");

/* Student Folders DOM */
const studentTreeEl = document.getElementById("student-tree");
const addSemBtn = document.getElementById("add-sem-btn");
const activePathLabel = document.getElementById("active-path-label");

const subjectOverviewView = document.getElementById("subject-overview-view");
const subjectForm = document.getElementById("subject-form");
const subjectNameInput = document.getElementById("subject-name-input");
const subjectFrameTitle = document.getElementById("subject-frame-title");
const subjectFrameCount = document.getElementById("subject-frame-count");
const subjectListGrid = document.getElementById("subject-list-grid");

const subjectDetailView = document.getElementById("subject-detail-view");
const backToSubjectsBtn = document.getElementById("back-to-subjects-btn");
const toggleItemFormBtn = document.getElementById("toggle-item-form-btn");
const itemForm = document.getElementById("item-form");
const itemFormTitle = document.getElementById("item-form-title");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const itemTitle = document.getElementById("item-title");
const itemDate = document.getElementById("item-date");
const itemBody = document.getElementById("item-body");
const itemFile = document.getElementById("item-file");
const currentFileNote = document.getElementById("current-file-note");
const itemSubmitBtn = document.getElementById("item-submit-btn");
const detailFrameTitle = document.getElementById("detail-frame-title");
const detailFrameCount = document.getElementById("detail-frame-count");
const itemsList = document.getElementById("items-list");

/* Finance DOM */
const toggleFinanceFormBtn = document.getElementById("toggle-finance-form-btn");
const financeForm = document.getElementById("finance-form");
const financeFormTitle = document.getElementById("finance-form-title");
const cancelFinanceBtn = document.getElementById("cancel-finance-btn");
const financeType = document.getElementById("finance-type");
const financeAmount = document.getElementById("finance-amount");
const financeCategory = document.getElementById("finance-category");
const financeDate = document.getElementById("finance-date");
const financeNote = document.getElementById("finance-note");
const financeSubmitBtn = document.getElementById("finance-submit-btn");
const financeIncomeEl = document.getElementById("finance-income");
const financeExpenseEl = document.getElementById("finance-expense");
const financeBalanceEl = document.getElementById("finance-balance");
const financeCountEl = document.getElementById("finance-count");
const financeListEl = document.getElementById("finance-list");
const financeFilterButtons = document.querySelectorAll("[data-finance-filter]");

/* Accounts DOM */
const toggleAccountFormBtn = document.getElementById("toggle-account-form-btn");
const accountForm = document.getElementById("account-form");
const accountFormTitle = document.getElementById("account-form-title");
const cancelAccountBtn = document.getElementById("cancel-account-btn");
const accountPlatform = document.getElementById("account-platform");
const accountUsername = document.getElementById("account-username");
const accountPassword = document.getElementById("account-password");
const toggleAccountPassBtn = document.getElementById("toggle-account-pass-btn");
const accountNote = document.getElementById("account-note");
const accountSubmitBtn = document.getElementById("account-submit-btn");
const accountSearchInput = document.getElementById("account-search-input");
const accountCountEl = document.getElementById("account-count");
const accountListEl = document.getElementById("account-list");

let studentTreeOpen = false;
let showStudentFolders = false;
let activeSemId = "sem-1";
let activeCategory = "note";
let activeSubject = null;
let editingItemId = null;
let currentIdCardUrl = null;
let currentProfileUrl = null;
let previewCardUrl = null;
let pendingRemoveCard = false;
let pendingRemoveProfile = false;
let financeFilter = "all";
let editingFinanceId = null;
let editingAccountId = null;
const revealedAccountIds = new Set();

let isSyncingCloud = false;
let cloudSyncTimer = null;

const categoryOpenMap = {};

const INFO_FIELDS = [
  "name",
  "matric",
  "ic",
  "email",
  "address",
  "program",
  "intake",
  "descendants",
  "citizenship",
];

const BACKUP_KEYS = [
  HASH_KEY,
  EMAIL_KEY,
  SIDEBAR_KEY,
  STUDENT_TREE_KEY,
  STUDENT_INFO_KEY,
  PROFILE_PHOTO_KEY,
  CARD_STYLE_KEY,
  FINANCE_KEY,
  ACCOUNTS_KEY,
];

function collectCloudState() {
  const payload = {};
  BACKUP_KEYS.forEach((key) => {
    const val = localStorage.getItem(key);
    if (val !== null) payload[key] = val;
  });
  return payload;
}

function applyCloudStateToLocal(cloudData) {
  if (!cloudData || typeof cloudData !== "object") return;
  BACKUP_KEYS.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(cloudData, key)) {
      localStorage.setItem(key, String(cloudData[key]));
    }
  });
}

async function getSupabaseUser() {
  if (!supabaseClient) return null;
  const {
    data: { session },
    error,
  } = await supabaseClient.auth.getSession();
  if (error || !session) return null;
  return session.user || null;
}

async function pullFromSupabase() {
  const user = await getSupabaseUser();
  if (!user) return false;

  const { data, error } = await supabaseClient
    .from("hub_state")
    .select("data, updated_at")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Supabase pull error:", error);
    return false;
  }

  if (data && data.data && Object.keys(data.data).length > 0) {
    applyCloudStateToLocal(data.data);
    return true;
  }
  return false;
}

async function pushToSupabase() {
  const user = await getSupabaseUser();
  if (!user || isSyncingCloud) return;

  isSyncingCloud = true;
  try {
    const payload = collectCloudState();
    const { error } = await supabaseClient
      .from("hub_state")
      .upsert(
        {
          user_id: user.id,
          data: payload,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      );

    if (error) console.error("Supabase push error:", error);
  } finally {
    isSyncingCloud = false;
  }
}

function scheduleCloudPush(delayMs = 600) {
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => {
    pushToSupabase();
  }, delayMs);
}

function createEmptyBucket() {
  return { subjects: [], items: [] };
}

function defaultTree() {
  return {
    semesters: [
      {
        id: "sem-1",
        name: "Sem 1",
        note: createEmptyBucket(),
        assignment: createEmptyBucket(),
      },
    ],
  };
}

function normalizeSemester(sem, index) {
  const noteSrc = sem?.note || sem?.nota || createEmptyBucket();
  const assignSrc = sem?.assignment || createEmptyBucket();

  return {
    id: sem?.id || `sem-${index + 1}`,
    name: sem?.name || `Sem ${index + 1}`,
    note: {
      subjects: Array.isArray(noteSrc.subjects) ? noteSrc.subjects : [],
      items: Array.isArray(noteSrc.items) ? noteSrc.items : [],
    },
    assignment: {
      subjects: Array.isArray(assignSrc.subjects) ? assignSrc.subjects : [],
      items: Array.isArray(assignSrc.items) ? assignSrc.items : [],
    },
  };
}

function getTree() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STUDENT_TREE_KEY));
    if (!parsed || !Array.isArray(parsed.semesters) || parsed.semesters.length === 0) {
      return defaultTree();
    }
    return {
      semesters: parsed.semesters.map((s, idx) => normalizeSemester(s, idx)),
    };
  } catch {
    return defaultTree();
  }
}

function saveTree(tree) {
  localStorage.setItem(STUDENT_TREE_KEY, JSON.stringify(tree));
  scheduleCloudPush();
}

function getActiveSem(tree) {
  return tree.semesters.find((s) => s.id === activeSemId) || tree.semesters[0];
}

function isCatExpanded(semId, cat) {
  const key = `${semId}_${cat}`;
  if (!(key in categoryOpenMap)) categoryOpenMap[key] = true;
  return categoryOpenMap[key];
}

function toggleCatExpanded(semId, cat) {
  const key = `${semId}_${cat}`;
  categoryOpenMap[key] = !isCatExpanded(semId, cat);
  renderSidebarTree();
}

function getStudentInfo() {
  try {
    return JSON.parse(localStorage.getItem(STUDENT_INFO_KEY)) || {};
  } catch {
    return {};
  }
}

function saveStudentInfo(info) {
  localStorage.setItem(STUDENT_INFO_KEY, JSON.stringify(info));
  scheduleCloudPush();
}

function getCardStyle() {
  try {
    const saved = JSON.parse(localStorage.getItem(CARD_STYLE_KEY)) || {};
    return {
      width: Math.min(460, Math.max(140, Number(saved.width) || 230)),
      height: Math.min(620, Math.max(180, Number(saved.height) || 340)),
      fit: saved.fit === "cover" ? "cover" : "contain",
    };
  } catch {
    return { width: 230, height: 340, fit: "contain" };
  }
}

function applyCardStyle(customStyle = null) {
  const style = customStyle || getCardStyle();
  if (!idCardPreview) return;
  idCardPreview.style.setProperty("--card-w", `${style.width}px`);
  idCardPreview.style.setProperty("--card-h", `${style.height}px`);
  idCardPreview.style.setProperty("--card-fit", "contain");
}

function clearPreviewCardUrl() {
  if (previewCardUrl) {
    URL.revokeObjectURL(previewCardUrl);
    previewCardUrl = null;
  }
}

function getFinanceRecords() {
  try {
    const data = JSON.parse(localStorage.getItem(FINANCE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveFinanceRecords(records) {
  localStorage.setItem(FINANCE_KEY, JSON.stringify(records));
  scheduleCloudPush();
}

function formatRM(val) {
  return `RM ${Number(val || 0).toFixed(2)}`;
}

function closeFinanceForm() {
  editingFinanceId = null;
  if (financeForm) {
    financeForm.reset();
    financeForm.hidden = true;
  }
}

function getAccounts() {
  try {
    const data = JSON.parse(localStorage.getItem(ACCOUNTS_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveAccounts(list) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
  scheduleCloudPush();
}

function closeAccountForm() {
  editingAccountId = null;
  if (accountPassword) accountPassword.type = "password";
  if (toggleAccountPassBtn) toggleAccountPassBtn.textContent = "Show";
  if (accountForm) {
    accountForm.reset();
    accountForm.hidden = true;
  }
}

function buildBackupPayload() {
  const data = {};
  BACKUP_KEYS.forEach((key) => {
    const val = localStorage.getItem(key);
    if (val !== null) data[key] = val;
  });
  return {
    app: "PersonalHub",
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
}

function openFileDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(FILE_STORE)) {
        db.createObjectStore(FILE_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function putFileRecord(file) {
  const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const db = await openFileDB();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(FILE_STORE, "readwrite");
    tx.objectStore(FILE_STORE).put({
      id,
      name: file.name,
      type: file.type || "application/octet-stream",
      size: file.size,
      blob: file,
    });
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
  return { id, name: file.name, size: file.size };
}

async function getFileRecord(id) {
  const db = await openFileDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(FILE_STORE, "readonly");
    const req = tx.objectStore(FILE_STORE).get(id);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function deleteFileRecord(id) {
  if (!id) return;
  try {
    const db = await openFileDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(FILE_STORE, "readwrite");
      tx.objectStore(FILE_STORE).delete(id);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  } catch {}
}

function showAuthError(msg) {
  if (!authError) return;
  authError.textContent = msg;
  authError.hidden = false;
}

function applySidebarState() {
  const hidden = localStorage.getItem(SIDEBAR_KEY) === "true";
  if (dashboardScreen) dashboardScreen.classList.toggle("sidebar-hidden", hidden);
  if (reopenSidebarBtn) reopenSidebarBtn.hidden = !hidden;
}

function setSidebarHidden(hidden) {
  localStorage.setItem(SIDEBAR_KEY, String(hidden));
  applySidebarState();
  scheduleCloudPush();
}

function formatBytes(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function openItemForm(isEdit = false) {
  if (!itemForm) return;
  itemForm.hidden = false;
  if (!isEdit) {
    editingItemId = null;
    itemForm.reset();
    if (itemDate) itemDate.value = new Date().toISOString().slice(0, 10);
    if (itemFormTitle) itemFormTitle.textContent = "Add New Record";
    if (itemSubmitBtn) itemSubmitBtn.textContent = "Save";
    if (currentFileNote) {
      currentFileNote.hidden = true;
      currentFileNote.textContent = "";
    }
  }
}

function closeItemForm() {
  editingItemId = null;
  if (itemForm) {
    itemForm.reset();
    itemForm.hidden = true;
  }
  if (currentFileNote) {
    currentFileNote.hidden = true;
    currentFileNote.textContent = "";
  }
}

function goToStudentProfile() {
  navButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.tab === "student"));
  Object.entries(tabPanels).forEach(([key, panel]) => {
    if (panel) panel.hidden = key !== "student";
  });
  showStudentFolders = false;
  activeSubject = null;
  closeItemForm();
  closeFinanceForm();
  closeAccountForm();
  renderStudentSection();
}

async function renderStudentInfo() {
  applyCardStyle();

  const info = getStudentInfo();
  INFO_FIELDS.forEach((key) => {
    const el = document.getElementById(`info-${key}`);
    if (el) el.textContent = info[key] || "-";
  });

  if (sidebarNameEl) sidebarNameEl.textContent = "Amirul Zafran";
  if (sidebarMatricEl && info.matric) sidebarMatricEl.textContent = info.matric;
  if (foldersProgramEl && info.program) foldersProgramEl.textContent = info.program;

  if (currentProfileUrl) {
    URL.revokeObjectURL(currentProfileUrl);
    currentProfileUrl = null;
  }

  const profilePhotoId = localStorage.getItem(PROFILE_PHOTO_KEY);
  if (sidebarAvatarEl) {
    let loadedProfile = false;
    if (profilePhotoId) {
      const rec = await getFileRecord(profilePhotoId);
      if (rec?.blob) {
        currentProfileUrl = URL.createObjectURL(rec.blob);
        sidebarAvatarEl.src = currentProfileUrl;
        loadedProfile = true;
      }
    }
    if (!loadedProfile) sidebarAvatarEl.src = DEFAULT_AVATAR_SRC;
  }

  // Kad matrik dikunci secara kekal — tidak boleh diubah melalui UI atau storage
  localStorage.removeItem(ID_CARD_KEY);
  if (currentIdCardUrl) {
    URL.revokeObjectURL(currentIdCardUrl);
    currentIdCardUrl = null;
  }

  if (idCardImg) {
    idCardImg.src = LOCKED_ID_CARD_SRC;
    idCardImg.hidden = false;
  }
  if (idCardPlaceholder) idCardPlaceholder.hidden = true;
}

function renderSidebarTree() {
  if (studentTreeWrap) studentTreeWrap.hidden = !studentTreeOpen;
  if (studentCollapseBtn) studentCollapseBtn.textContent = studentTreeOpen ? "▾" : "▸";
  if (!studentTreeEl) return;

  const tree = getTree();
  const activeSem = getActiveSem(tree);
  activeSemId = activeSem.id;

  studentTreeEl.innerHTML = "";

  tree.semesters.forEach((sem) => {
    const block = document.createElement("div");
    block.className = "sem-block";

    const head = document.createElement("div");
    head.className = "sem-header";

    const semBtn = document.createElement("button");
    semBtn.type = "button";
    semBtn.className = `sem-btn ${sem.id === activeSemId ? "is-active" : ""}`;
    semBtn.textContent = sem.name;
    semBtn.addEventListener("click", () => {
      activeSemId = sem.id;
      activeSubject = null;
      showStudentFolders = true;
      closeItemForm();
      renderStudentSection();
    });
    head.appendChild(semBtn);

    if (tree.semesters.length > 1) {
      const delSem = document.createElement("button");
      delSem.type = "button";
      delSem.className = "tiny-del";
      delSem.textContent = "×";
      delSem.addEventListener("click", () => {
        if (!confirm(`Delete ${sem.name}?`)) return;
        const latest = getTree();
        latest.semesters = latest.semesters.filter((x) => x.id !== sem.id);
        saveTree(latest);
        activeSemId = latest.semesters[0].id;
        activeSubject = null;
        renderStudentSection();
      });
      head.appendChild(delSem);
    }

    block.appendChild(head);

    const catList = document.createElement("div");
    catList.className = "cat-list";

    ["note", "assignment"].forEach((cat) => {
      const expanded = isCatExpanded(sem.id, cat);
      const isCatActive = sem.id === activeSemId && activeCategory === cat;

      const catRow = document.createElement("div");
      catRow.className = "cat-row";

      const catBtn = document.createElement("button");
      catBtn.type = "button";
      catBtn.className = `cat-btn ${showStudentFolders && isCatActive && activeSubject === null ? "is-active" : ""}`;
      catBtn.textContent = cat === "note" ? "Note" : "Assignment";
      catBtn.addEventListener("click", () => {
        activeSemId = sem.id;
        activeCategory = cat;
        activeSubject = null;
        showStudentFolders = true;
        closeItemForm();
        renderStudentSection();
      });

      const chev = document.createElement("button");
      chev.type = "button";
      chev.className = "chevron-btn sm";
      chev.textContent = expanded ? "▾" : "▸";
      chev.addEventListener("click", () => toggleCatExpanded(sem.id, cat));

      catRow.append(catBtn, chev);
      catList.appendChild(catRow);

      if (expanded) {
        const subjList = document.createElement("div");
        subjList.className = "subj-list";

        (sem[cat]?.subjects || []).forEach((subj) => {
          const row = document.createElement("div");
          row.className = "subj-row";

          const sBtn = document.createElement("button");
          sBtn.type = "button";
          sBtn.className = `subj-btn ${showStudentFolders && isCatActive && activeSubject === subj ? "is-active" : ""}`;
          sBtn.textContent = `↳ ${subj}`;
          sBtn.addEventListener("click", () => {
            activeSemId = sem.id;
            activeCategory = cat;
            activeSubject = subj;
            showStudentFolders = true;
            closeItemForm();
            renderStudentSection();
          });

          const delSubj = document.createElement("button");
          delSubj.type = "button";
          delSubj.className = "tiny-del";
          delSubj.textContent = "×";
          delSubj.addEventListener("click", () => {
            if (!confirm(`Delete subject "${subj}" along with all its records?`)) return;
            const latest = getTree();
            const targetSem = latest.semesters.find((s) => s.id === sem.id);
            if (!targetSem) return;
            targetSem[cat].subjects = targetSem[cat].subjects.filter((x) => x !== subj);
            targetSem[cat].items = targetSem[cat].items.filter((it) => it.subject !== subj);
            saveTree(latest);
            if (activeSubject === subj) activeSubject = null;
            renderStudentSection();
          });

          row.append(sBtn, delSubj);
          subjList.appendChild(row);
        });

        catList.appendChild(subjList);
      }
    });

    block.appendChild(catList);
    studentTreeEl.appendChild(block);
  });
}

function renderSubjectOverview() {
  const tree = getTree();
  const sem = getActiveSem(tree);
  const bucket = sem[activeCategory];
  const catLabel = activeCategory === "note" ? "Note" : "Assignment";

  if (activePathLabel) activePathLabel.textContent = `${sem.name} › ${catLabel}`;
  if (subjectFrameTitle) subjectFrameTitle.textContent = `${sem.name} — ${catLabel}`;
  if (subjectFrameCount) subjectFrameCount.textContent = `${bucket.subjects.length} Subject`;

  if (!subjectListGrid) return;
  subjectListGrid.innerHTML = "";

  if (bucket.subjects.length === 0) {
    subjectListGrid.innerHTML = `<p class="muted">No subject added. Type a subject name above and click <strong>+ Add Subject</strong>.</p>`;
    return;
  }

  bucket.subjects.forEach((subj) => {
    const count = bucket.items.filter((it) => it.subject === subj).length;
    const row = document.createElement("div");
    row.className = "subject-card-row";

    const left = document.createElement("div");
    const title = document.createElement("div");
    title.className = "subject-card-title";
    title.textContent = subj;

    const meta = document.createElement("div");
    meta.className = "subject-card-meta";
    meta.textContent = `${count} rekod`;
    left.append(title, meta);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!confirm(`Delete subject "${subj}" along with all its records?`)) return;
      const latest = getTree();
      const targetSem = latest.semesters.find((s) => s.id === sem.id);
      if (!targetSem) return;
      targetSem[activeCategory].subjects = targetSem[activeCategory].subjects.filter((x) => x !== subj);
      targetSem[activeCategory].items = targetSem[activeCategory].items.filter((it) => it.subject !== subj);
      saveTree(latest);
      renderStudentUI();
    });

    row.addEventListener("click", () => {
      activeSubject = subj;
      closeItemForm();
      renderStudentUI();
    });

    row.append(left, delBtn);
    subjectListGrid.appendChild(row);
  });
}

function renderSubjectDetail() {
  const tree = getTree();
  const sem = getActiveSem(tree);
  const bucket = sem[activeCategory];
  const catLabel = activeCategory === "note" ? "Note" : "Assignment";
  const items = bucket.items.filter((it) => it.subject === activeSubject);

  if (activePathLabel) activePathLabel.textContent = `${sem.name} › ${catLabel} › ${activeSubject}`;
  if (detailFrameTitle) detailFrameTitle.textContent = activeSubject;
  if (detailFrameCount) detailFrameCount.textContent = `${items.length} Record`;

  if (!itemsList) return;
  itemsList.innerHTML = "";

  if (items.length === 0) {
    itemsList.innerHTML = `<p class="muted">No records found in this subject. Press <strong>+ Add Record</strong> to add one.</p>`;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "item-card";

    const top = document.createElement("div");
    top.className = "item-top";
    const dateSpan = document.createElement("span");
    dateSpan.className = "date-text";
    dateSpan.textContent = `Date: ${item.date || "-"}`;
    top.appendChild(dateSpan);

    const h3 = document.createElement("h3");
    h3.textContent = item.title;

    const p = document.createElement("p");
    p.textContent = item.body;

    card.append(top, h3, p);

    if (item.file && item.file.id) {
      const dlLink = document.createElement("a");
      dlLink.href = "#";
      dlLink.className = "file-link";
      dlLink.textContent = `File: ${item.file.name} (${formatBytes(item.file.size)}) — Download`;
      dlLink.addEventListener("click", async (e) => {
        e.preventDefault();
        const rec = await getFileRecord(item.file.id);
        if (!rec?.blob) {
          alert("File not found in this browser's storage.");
          return;
        }
        const url = URL.createObjectURL(rec.blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = rec.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
      card.appendChild(dlLink);
    }

    const actions = document.createElement("div");
    actions.className = "item-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      editingItemId = item.id;
      openItemForm(true);
      if (itemTitle) itemTitle.value = item.title;
      if (itemDate) itemDate.value = item.date || "";
      if (itemBody) itemBody.value = item.body;
      if (itemFile) itemFile.value = "";
      if (itemFormTitle) itemFormTitle.textContent = "Edit Record";
      if (itemSubmitBtn) itemSubmitBtn.textContent = "Update";
      if (currentFileNote) {
        if (item.file?.name) {
          currentFileNote.hidden = false;
          currentFileNote.textContent = `Current File: ${item.file.name}`;
        } else {
          currentFileNote.hidden = true;
        }
      }
      itemForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", async () => {
      if (!confirm(`Delete "${item.title}"?`)) return;
      const latest = getTree();
      const targetSem = latest.semesters.find((s) => s.id === sem.id);
      if (!targetSem) return;
      const found = targetSem[activeCategory].items.find((x) => x.id === item.id);
      if (found?.file?.id) await deleteFileRecord(found.file.id);
      targetSem[activeCategory].items = targetSem[activeCategory].items.filter((x) => x.id !== item.id);
      saveTree(latest);
      if (editingItemId === item.id) closeItemForm();
      renderSubjectDetail();
    });

    actions.append(editBtn, delBtn);
    card.appendChild(actions);
    itemsList.appendChild(card);
  });
}

function renderStudentUI() {
  const showingOverview = activeSubject === null;
  if (subjectOverviewView) subjectOverviewView.hidden = !showingOverview;
  if (subjectDetailView) subjectDetailView.hidden = showingOverview;
  if (showingOverview) renderSubjectOverview();
  else renderSubjectDetail();
}

async function renderStudentSection() {
  renderSidebarTree();
  if (studentInfoView) studentInfoView.hidden = showStudentFolders;
  if (studentFoldersView) studentFoldersView.hidden = !showStudentFolders;

  if (!showStudentFolders) {
    await renderStudentInfo();
  } else {
    const info = getStudentInfo();
    if (foldersProgramEl && info.program) foldersProgramEl.textContent = info.program;
    renderStudentUI();
  }
}

function renderFinance() {
  const allRecords = getFinanceRecords();
  const totalIncome = allRecords
    .filter((r) => r.type === "income")
    .reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const totalExpense = allRecords
    .filter((r) => r.type === "expense")
    .reduce((sum, r) => sum + Number(r.amount || 0), 0);

  if (financeIncomeEl) financeIncomeEl.textContent = formatRM(totalIncome);
  if (financeExpenseEl) financeExpenseEl.textContent = formatRM(totalExpense);
  if (financeBalanceEl) financeBalanceEl.textContent = formatRM(totalIncome - totalExpense);

  const filtered =
    financeFilter === "all" ? allRecords : allRecords.filter((r) => r.type === financeFilter);

  if (financeCountEl) financeCountEl.textContent = `${filtered.length} Record`;
  if (!financeListEl) return;
  financeListEl.innerHTML = "";

  if (filtered.length === 0) {
    financeListEl.innerHTML = `<p class="muted">No finance records to display.</p>`;
    return;
  }

  filtered.forEach((rec) => {
    const row = document.createElement("div");
    row.className = "finance-row";

    const info = document.createElement("div");
    const title = document.createElement("div");
    title.className = "subject-card-title";
    title.textContent = `${rec.category} · ${rec.date || "-"}`;

    const note = document.createElement("div");
    note.className = "subject-card-meta";
    note.textContent = rec.note || (rec.type === "income" ? "Income" : "Expense");
    info.append(title, note);

    const right = document.createElement("div");
    right.className = "head-actions";

    const amt = document.createElement("span");
    amt.className = `finance-amount ${rec.type === "income" ? "is-income" : "is-expense"}`;
    amt.textContent = `${rec.type === "income" ? "+" : "-"} ${formatRM(rec.amount)}`;

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      editingFinanceId = rec.id;
      if (financeForm) financeForm.hidden = false;
      if (financeFormTitle) financeFormTitle.textContent = "Edit Transaction";
      if (financeSubmitBtn) financeSubmitBtn.textContent = "Update Transaction";
      if (financeType) financeType.value = rec.type;
      if (financeAmount) financeAmount.value = rec.amount;
      if (financeCategory) financeCategory.value = rec.category;
      if (financeDate) financeDate.value = rec.date || "";
      if (financeNote) financeNote.value = rec.note || "";
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      if (!confirm("Delete this transaction?")) return;
      saveFinanceRecords(getFinanceRecords().filter((x) => x.id !== rec.id));
      renderFinance();
    });

    right.append(amt, editBtn, delBtn);
    row.append(info, right);
    financeListEl.appendChild(row);
  });
}

function renderAccounts() {
  const query = (accountSearchInput?.value || "").trim().toLowerCase();
  const all = getAccounts();
  const list = query
    ? all.filter(
        (a) =>
          (a.platform || "").toLowerCase().includes(query) ||
          (a.username || "").toLowerCase().includes(query)
      )
    : all;

  if (accountCountEl) accountCountEl.textContent = `${list.length} Account`;
  if (!accountListEl) return;
  accountListEl.innerHTML = "";

  if (list.length === 0) {
    accountListEl.innerHTML = `<p class="muted">No accounts saved.</p>`;
    return;
  }

  list.forEach((acc) => {
    const row = document.createElement("div");
    row.className = "account-card";

    const info = document.createElement("div");
    info.className = "account-meta";
    const title = document.createElement("div");
    title.className = "subject-card-title";
    title.textContent = `${acc.platform} · ${acc.username}`;

    const isRevealed = revealedAccountIds.has(acc.id);
    const meta = document.createElement("div");
    meta.className = "account-secret";
    meta.textContent = `Password: ${isRevealed ? acc.password : "••••••••"}${acc.note ? ` · ${acc.note}` : ""}`;
    info.append(title, meta);

    const actions = document.createElement("div");
    actions.className = "head-actions";

    const revealBtn = document.createElement("button");
    revealBtn.type = "button";
    revealBtn.className = "btn-outline btn-sm";
    revealBtn.textContent = isRevealed ? "Hide" : "Show";
    revealBtn.addEventListener("click", () => {
      if (revealedAccountIds.has(acc.id)) revealedAccountIds.delete(acc.id);
      else revealedAccountIds.add(acc.id);
      renderAccounts();
    });

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      editingAccountId = acc.id;
      if (accountForm) accountForm.hidden = false;
      if (accountFormTitle) accountFormTitle.textContent = "Edit Account";
      if (accountSubmitBtn) accountSubmitBtn.textContent = "Update Account";
      if (accountPlatform) accountPlatform.value = acc.platform;
      if (accountUsername) accountUsername.value = acc.username;
      if (accountPassword) accountPassword.value = acc.password;
      if (accountNote) accountNote.value = acc.note || "";
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      if (!confirm(`Delete account "${acc.platform}"?`)) return;
      saveAccounts(getAccounts().filter((x) => x.id !== acc.id));
      renderAccounts();
    });

    actions.append(revealBtn, editBtn, delBtn);
    row.append(info, actions);
    accountListEl.appendChild(row);
  });
}

async function refreshAllViewsAfterSync() {
  applySidebarState();
  await renderStudentSection();
  renderFinance();
  renderAccounts();
}

async function showDashboardWithCloudSync() {
  if (loginScreen) loginScreen.hidden = true;
  if (dashboardScreen) dashboardScreen.hidden = false;
  document.body.classList.add("is-dashboard");
  localStorage.setItem(SESSION_KEY, "true");

  const hadCloudData = await pullFromSupabase();
  if (!hadCloudData) {
    await pushToSupabase();
  }
  await refreshAllViewsAfterSync();
}

/* Events */
if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.textContent = isHidden ? "Hide" : "Show";
    togglePasswordBtn.setAttribute("aria-pressed", String(isHidden));
  });
}

if (authForm) {
  authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (authError) authError.hidden = true;

    const email = (ownerEmail?.value || "").trim();
    const password = passwordInput?.value || "";

    if (!supabaseClient) {
      showAuthError("Supabase SDK gagal dimuatkan. Semak sambungan internet.");
      return;
    }

    if (authBtn) {
      authBtn.disabled = true;
      authBtn.textContent = "Logging in...";
    }

    try {
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) {
        showAuthError(error.message || "E-mel atau kata laluan tidak sah.");
        return;
      }
      localStorage.setItem(EMAIL_KEY, email);
      await showDashboardWithCloudSync();
    } catch (err) {
      showAuthError(err?.message || "Ralat tidak dijangka semasa login.");
    } finally {
      if (authBtn) {
        authBtn.disabled = false;
        authBtn.textContent = "Login";
      }
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    if (supabaseClient) await supabaseClient.auth.signOut();
    localStorage.removeItem(SESSION_KEY);
    document.body.classList.remove("is-dashboard");
    if (dashboardScreen) dashboardScreen.hidden = true;
    if (loginScreen) loginScreen.hidden = false;
  });
}

if (toggleSidebarBtn) toggleSidebarBtn.addEventListener("click", () => setSidebarHidden(true));
if (reopenSidebarBtn) reopenSidebarBtn.addEventListener("click", () => setSidebarHidden(false));
if (profileTriggerBtn) profileTriggerBtn.addEventListener("click", goToStudentProfile);

if (studentCollapseBtn) {
  studentCollapseBtn.addEventListener("click", () => {
    studentTreeOpen = !studentTreeOpen;
    renderSidebarTree();
  });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    navButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    Object.entries(tabPanels).forEach(([key, panel]) => {
      if (panel) panel.hidden = key !== tab;
    });
    if (tab === "student") {
      showStudentFolders = false;
      activeSubject = null;
      renderStudentSection();
    } else if (tab === "finance") {
      renderFinance();
    } else if (tab === "accounts") {
      renderAccounts();
    }
  });
});

if (addSemBtn) {
  addSemBtn.addEventListener("click", () => {
    const tree = getTree();
    const nextNum = tree.semesters.length + 1;
    const name = prompt("Semester Name:", `Sem ${nextNum}`);
    if (!name || !name.trim()) return;
    const clean = name.trim();
    const newSem = {
      id: `sem-${Date.now()}`,
      name: clean,
      note: createEmptyBucket(),
      assignment: createEmptyBucket(),
    };
    tree.semesters.push(newSem);
    saveTree(tree);
    activeSemId = newSem.id;
    activeSubject = null;
    studentTreeOpen = true;
    showStudentFolders = true;
    renderStudentSection();
  });
}

if (editInfoBtn && studentInfoForm) {
  editInfoBtn.addEventListener("click", () => {
    const info = getStudentInfo();
    INFO_FIELDS.forEach((key) => {
      const el = document.getElementById(`input-${key}`);
      if (el) el.value = info[key] || "";
    });
    const style = getCardStyle();
    if (cardWidthInput) cardWidthInput.value = style.width;
    if (cardHeightInput) cardHeightInput.value = style.height;
    if (cardFitSelect) cardFitSelect.value = style.fit;
    pendingRemoveCard = false;
    pendingRemoveProfile = false;
    studentInfoForm.hidden = false;
  });
}

if (cancelInfoBtn && studentInfoForm) {
  cancelInfoBtn.addEventListener("click", () => {
    clearPreviewCardUrl();
    pendingRemoveCard = false;
    pendingRemoveProfile = false;
    studentInfoForm.hidden = true;
    renderStudentInfo();
  });
}

if (idCardInput) {
  idCardInput.addEventListener("change", () => {
    clearPreviewCardUrl();
    idCardInput.value = "";
    pendingRemoveCard = false;
    renderStudentInfo();
  });
}

if (removeCardBtn) {
  removeCardBtn.addEventListener("click", () => {
    clearPreviewCardUrl();
    if (idCardInput) idCardInput.value = "";
    pendingRemoveCard = false;
    renderStudentInfo();
  });
}

if (removeProfilePhotoBtn) {
  removeProfilePhotoBtn.addEventListener("click", () => {
    if (profilePhotoInput) profilePhotoInput.value = "";
    pendingRemoveProfile = true;
  });
}

if (studentInfoForm) {
  studentInfoForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const info = {};
    INFO_FIELDS.forEach((key) => {
      const el = document.getElementById(`input-${key}`);
      info[key] = (el?.value || "").trim();
    });
    saveStudentInfo(info);

    const style = {
      width: Math.min(460, Math.max(140, Number(cardWidthInput?.value) || 230)),
      height: Math.min(620, Math.max(180, Number(cardHeightInput?.value) || 340)),
      fit: cardFitSelect?.value === "cover" ? "cover" : "contain",
    };
    localStorage.setItem(CARD_STYLE_KEY, JSON.stringify(style));

    if (pendingRemoveProfile) {
      const oldId = localStorage.getItem(PROFILE_PHOTO_KEY);
      if (oldId) await deleteFileRecord(oldId);
      localStorage.removeItem(PROFILE_PHOTO_KEY);
    } else if (profilePhotoInput?.files?.[0]) {
      const oldId = localStorage.getItem(PROFILE_PHOTO_KEY);
      if (oldId) await deleteFileRecord(oldId);
      const saved = await putFileRecord(profilePhotoInput.files[0]);
      localStorage.setItem(PROFILE_PHOTO_KEY, saved.id);
    }

    // Kad matrik kekal terkunci; abaikan sebarang cubaan ubah atau buang
    localStorage.removeItem(ID_CARD_KEY);
    if (idCardInput) idCardInput.value = "";

    scheduleCloudPush(100);
    clearPreviewCardUrl();
    pendingRemoveCard = false;
    pendingRemoveProfile = false;
    studentInfoForm.hidden = true;
    await renderStudentInfo();
  });
}

if (subjectForm) {
  subjectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (subjectNameInput?.value || "").trim();
    if (!name) return;
    const tree = getTree();
    const sem = getActiveSem(tree);
    const bucket = sem[activeCategory];
    if (!bucket.subjects.some((s) => s.toLowerCase() === name.toLowerCase())) {
      bucket.subjects.push(name);
      saveTree(tree);
    }
    subjectForm.reset();
    renderStudentSection();
  });
}

if (backToSubjectsBtn) {
  backToSubjectsBtn.addEventListener("click", () => {
    activeSubject = null;
    closeItemForm();
    renderStudentUI();
  });
}

if (toggleItemFormBtn) toggleItemFormBtn.addEventListener("click", () => openItemForm(false));
if (cancelEditBtn) cancelEditBtn.addEventListener("click", closeItemForm);

if (itemForm) {
  itemForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = (itemTitle?.value || "").trim();
    const date = itemDate?.value || new Date().toISOString().slice(0, 10);
    const body = (itemBody?.value || "").trim();
    if (!title || !body || !activeSubject) return;

    const tree = getTree();
    const sem = getActiveSem(tree);
    const bucket = sem[activeCategory];
    const selectedFile = itemFile?.files?.[0] || null;

    if (editingItemId) {
      const idx = bucket.items.findIndex((x) => x.id === editingItemId);
      if (idx !== -1) {
        let fileMeta = bucket.items[idx].file || null;
        if (selectedFile) {
          if (fileMeta?.id) await deleteFileRecord(fileMeta.id);
          fileMeta = await putFileRecord(selectedFile);
        }
        bucket.items[idx] = { ...bucket.items[idx], title, date, body, file: fileMeta };
      }
    } else {
      const fileMeta = selectedFile ? await putFileRecord(selectedFile) : null;
      bucket.items.unshift({
        id: `item_${Date.now()}`,
        subject: activeSubject,
        title,
        date,
        body,
        file: fileMeta,
      });
    }

    saveTree(tree);
    closeItemForm();
    renderSubjectDetail();
  });
}

if (toggleFinanceFormBtn && financeForm) {
  toggleFinanceFormBtn.addEventListener("click", () => {
    editingFinanceId = null;
    financeForm.reset();
    if (financeDate) financeDate.value = new Date().toISOString().slice(0, 10);
    if (financeFormTitle) financeFormTitle.textContent = "Add Transaction";
    if (financeSubmitBtn) financeSubmitBtn.textContent = "Save Transaction";
    financeForm.hidden = false;
  });
}

if (cancelFinanceBtn) cancelFinanceBtn.addEventListener("click", closeFinanceForm);

financeFilterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    financeFilter = btn.dataset.financeFilter || "all";
    financeFilterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    renderFinance();
  });
});

if (financeForm) {
  financeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = financeType?.value === "income" ? "income" : "expense";
    const amount = Number(financeAmount?.value || 0);
    const category = (financeCategory?.value || "").trim();
    const date = financeDate?.value || new Date().toISOString().slice(0, 10);
    const note = (financeNote?.value || "").trim();
    if (!amount || !category) return;

    const list = getFinanceRecords();
    if (editingFinanceId) {
      const idx = list.findIndex((x) => x.id === editingFinanceId);
      if (idx !== -1) list[idx] = { ...list[idx], type, amount, category, date, note };
    } else {
      list.unshift({ id: `fin_${Date.now()}`, type, amount, category, date, note });
    }
    saveFinanceRecords(list);
    closeFinanceForm();
    renderFinance();
  });
}

if (toggleAccountFormBtn && accountForm) {
  toggleAccountFormBtn.addEventListener("click", () => {
    editingAccountId = null;
    accountForm.reset();
    if (accountFormTitle) accountFormTitle.textContent = "Add Account";
    if (accountSubmitBtn) accountSubmitBtn.textContent = "Save Account";
    accountForm.hidden = false;
  });
}

if (cancelAccountBtn) cancelAccountBtn.addEventListener("click", closeAccountForm);

if (toggleAccountPassBtn && accountPassword) {
  toggleAccountPassBtn.addEventListener("click", () => {
    const isHidden = accountPassword.type === "password";
    accountPassword.type = isHidden ? "text" : "password";
    toggleAccountPassBtn.textContent = isHidden ? "Hide" : "Show";
  });
}

if (accountForm) {
  accountForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const platform = (accountPlatform?.value || "").trim();
    const username = (accountUsername?.value || "").trim();
    const password = accountPassword?.value || "";
    const note = (accountNote?.value || "").trim();
    if (!platform || !username || !password) return;

    const list = getAccounts();
    if (editingAccountId) {
      const idx = list.findIndex((x) => x.id === editingAccountId);
      if (idx !== -1) list[idx] = { ...list[idx], platform, username, password, note };
    } else {
      list.unshift({ id: `acc_${Date.now()}`, platform, username, password, note });
    }
    saveAccounts(list);
    closeAccountForm();
    renderAccounts();
  });
}

if (accountSearchInput) accountSearchInput.addEventListener("input", renderAccounts);

if (exportBackupBtn) {
  exportBackupBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(buildBackupPayload(), null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `personal-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

if (importBackupBtn && importBackupInput) {
  importBackupBtn.addEventListener("click", () => importBackupInput.click());
  importBackupInput.addEventListener("change", async () => {
    const file = importBackupInput.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const payload = parsed?.data && typeof parsed.data === "object" ? parsed.data : parsed;
      BACKUP_KEYS.forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(payload, key)) {
          localStorage.setItem(key, String(payload[key]));
        }
      });
      await pushToSupabase();
      await refreshAllViewsAfterSync();
      alert("Import JSON berjaya dan disegerakkan ke Supabase.");
    } catch {
      alert("Fail JSON tidak sah.");
    } finally {
      importBackupInput.value = "";
    }
  });
}

window.addEventListener("DOMContentLoaded", async () => {
  const savedEmail = localStorage.getItem(EMAIL_KEY);
  if (savedEmail && ownerEmail) ownerEmail.value = savedEmail;

  const user = await getSupabaseUser();
  if (user) {
    await showDashboardWithCloudSync();
  } else {
    document.body.classList.remove("is-dashboard");
    if (dashboardScreen) dashboardScreen.hidden = true;
    if (loginScreen) loginScreen.hidden = false;
  }
});
