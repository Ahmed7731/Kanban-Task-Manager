export { }
const TODO_ITEMS_STORAGE_KEY = "to_do_items_html";
const toDoSavedItemsHtml = localStorage.getItem(TODO_ITEMS_STORAGE_KEY);
const TODO_COUNTER_STORAGE_KEY = "to_do_counter";
const INPROGRESS_ITEMS_STORAGE_KEY = "in_progress_items_html";
const inProgressSavedItemsHtml = localStorage.getItem(INPROGRESS_ITEMS_STORAGE_KEY);
const COMPLETED_ITEMS_STORAGE_KEY = "completed_items_html";
const completedSavedItemsHtml = localStorage.getItem(COMPLETED_ITEMS_STORAGE_KEY);
let idCounter = Number(localStorage.getItem(TODO_COUNTER_STORAGE_KEY)) || 1;
let addBtn = document.getElementById("add-btn") as HTMLElement | null;
let closeBtn = document.getElementById("close-btn") as HTMLButtonElement | null;
let cancelBtn = document.getElementById("cancel-btn") as HTMLButtonElement | null;
let createBtn = document.getElementById("create-btn") as HTMLButtonElement | null;
let saveBtn = document.getElementById("save-btn") as HTMLButtonElement | null;
let addLabel = document.getElementById("add-label") as HTMLElement | null;
let taskModal = document.getElementById("task-modal") as HTMLElement | null;
let editingCard: HTMLElement | null = null;
let titleInput = document.getElementById("title") as HTMLInputElement | null;
let titleError = document.getElementById("title-error") as HTMLElement | null;
let titleCountError = document.getElementById("title-count-error") as HTMLElement | null;
let titleMaxError = document.getElementById("title-max-error") as HTMLElement | null;
const dateInput = document.getElementById("date") as HTMLInputElement | null;
let dateError = document.getElementById("date-error") as HTMLElement | null;
let descriptionInput = document.getElementById("description") as HTMLTextAreaElement | null;
const prioritySelect = document.getElementById("priority") as HTMLSelectElement | null;
let wordCount = document.getElementById("word-count") as HTMLInputElement | null;
const taskForm = document.getElementById("task-form") as HTMLFormElement | null;
let toDoItems = document.getElementById("to-do-items") as HTMLElement | null;
let toDoBody = document.getElementById("to-do-body") as HTMLElement | null;
let toDoTasks = document.getElementById("to-do-tasks") as HTMLElement | null;
let inProgressItems = document.getElementById("in-progress-items") as HTMLElement | null;
let inProgressBody = document.getElementById("in-progress-body") as HTMLElement | null;
let inProgressTasks = document.getElementById("in-progress-tasks") as HTMLElement | null;
let completedItems = document.getElementById("completed-items") as HTMLElement | null;
let completedBody = document.getElementById("completed-body") as HTMLElement | null;
let completedTasks = document.getElementById("completed-tasks") as HTMLElement | null;

closeBtn?.addEventListener("click", closeModal);
cancelBtn?.addEventListener("click", closeModal);
createBtn?.addEventListener("click", () => {
    taskModal?.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    titleInput?.focus();
});
function getPriorityHtml(priority: string): string {
    if (priority === "low") {
        return `
        <div class="bg-blue-50 rounded-lg w-12 text-center py-1 px-1.5 ms-1">
            <div class="flex items-center gap-2">
                <span class="inline-block w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                <p class="text-blue-600 text-2xs font-semibold">LOW</p>
            </div>
        </div>`;
    }
    if (priority === "high") {
        return `
        <div class="bg-red-50 rounded-lg px-2 py-1 w-27 ms-1">
            <div class="flex items-center gap-2">
                <span class="inline-block w-1.5 h-1.5 rounded-full bg-red-600"></span>
                <p class="text-red-600 text-2xs font-semibold">HIGH PRIORITY</p>
            </div>
        </div>`;
    }
    return `
    <div class="bg-amber-50 rounded-lg w-17 text-center p-1 ms-1">
        <div class="flex items-center gap-2">
            <span class="inline-block w-1.5 h-1.5 rounded-full bg-amber-600"></span>
            <p class="text-amber-600 text-2xs font-semibold">MEDIUM</p>
        </div>
    </div>`;
}
function getDatesLabelsHtml(cardDate: string | undefined, dueDate: string, createdTime: string | number, isCompleted?: boolean): string {

    const isOverdue = isTaskOverdue(cardDate, isCompleted);

    let dateHtml = ``;

    if (!isOverdue || isCompleted) {
        if (dueDate != "") {
            dateHtml = `
        <i class="fa-regular fa-calendar"></i>
        <span class="me-2">${dueDate}</span>
    `;
        }

        return `
    </div>    
    <div class="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate-400 pb-3 border-b border-slate-100 mt-4">
        ${dateHtml}
        <i class="fa-regular fa-clock"></i>
        <span class="time-label" data-created="${createdTime}">Just now</span>
    </div>
`;
    }
    else {
        return `
        <div class="bg-red-100 rounded-lg text-center py-1 px-2 ms-1">
            <div class="flex items-center gap-1 text-red-600 text-2xs font-semibold whitespace-nowrap">
                <i class="fa-solid fa-triangle-exclamation shrink-0"></i>
                <span>OVERDUE</span>
            </div>
        </div>
        </div>
            <div class="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate-400 pb-3 border-b border-slate-100 mt-4">
            <i class="fa-regular fa-calendar text-red-500"></i>
            <span class="me-2 text-red-500">${dueDate}</span>
            <i class="fa-regular fa-clock"></i>
            <span class="time-label" data-created="${createdTime}">Just now</span>
        </div>
    `;
    }
}
function getToDoHtml(taskId: string, title: string | undefined, description: string | undefined, selectedPriority: string, cardDate: string, priorityHtml: string, datesLabelsHtml: string): string {
    const isOverdue = isTaskOverdue(cardDate);
    const overDueOutlineClasses = isOverdue ? "outline-3 outline-red-100" : "";
    return `
        <div class="task-card min-w-0 overflow-hidden bg-white shadow-sm border border-slate-100 ${overDueOutlineClasses} hover:shadow-md hover:border-slate-200 transition-[box-shadow,border-color] duration-200 rounded-[10px] min-h-[25vh] mt-6 p-4 group"
        data-id="${taskId}"
        data-title="${title}"
        data-description="${description}"
        data-priority="${selectedPriority}"
        data-date="${cardDate}">

        <div class="flex justify-between items-center">
            <div class="flex items-center gap-2">
                <span class="inline-block w-2 h-2 rounded-full bg-slate-300"></span>
                <span class="text-2xs font-medium text-slate-400 tracking-wider">#${String(taskId).padStart(3, "0")}</span>
            </div>
            <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
                <button type="button" class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-md transition-colors">
                    <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
                </button>
                <button type="button" class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-md transition-colors">
                    <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
                </button>
            </div>
        </div>
        <p class="mt-3 font-semibold text-slate-800 mb-2 leading-snug">${title}</p>
        <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">${description}</p>
        <div class="flex flex-wrap items-center gap-1.5">
            ${priorityHtml}
            ${datesLabelsHtml}
        <div class="flex flex-wrap items-center gap-2 mt-3">
            <button type="button" class="start-btn rounded-md text-[11px] px-3 py-2 font-semibold transition-all duration-200 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200">
                <i class="fa-solid fa-play pointer-events-none"></i>
                <span>Start</span>
            </button>
            <button type="button" class="completed-btn text-[11px] px-3 py-2 rounded-md font-semibold transition-all duration-200 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
                <i class="fa-solid fa-check pointer-events-none"></i>
                <span>Complete</span>
            </button>
        </div>
    </div>
    `;
}
function getInProgressHtml(taskId: string, title: string, description: string, selectedPriority: string, cardDate: string, priorityHtml: string, datesLabelsHtml: string): string {
    const isOverdue = isTaskOverdue(cardDate);
    const overDueOutlineClasses = isOverdue ? "outline-3 outline-red-100" : "";
    return `
        <div class="task-card min-w-0 overflow-hidden bg-white shadow-sm ${overDueOutlineClasses} border border-slate-100 hover:shadow-md hover:border-slate-200 transition-[box-shadow,border-color] duration-200 rounded-[10px] min-h-[25vh] mt-6 p-4 group"
        data-id="${taskId}"
        data-title="${title}"
        data-description="${description}"
        data-priority="${selectedPriority}"
        data-date="${cardDate}">
        <div class="flex justify-between items-center">
            <div class="flex items-center gap-2">
                <span class="inline-block w-2 h-2 rounded-full bg-amber-400"></span>
                <span class="text-2xs font-medium text-slate-400 tracking-wider">#${String(taskId).padStart(3, "0")}</span>
            </div>
            <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
                <button type="button" class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-md transition-colors">
                    <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
                </button>
                <button type="button" class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-md transition-colors">
                    <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
                </button>
            </div>
        </div>
        <p class="mt-3 font-semibold text-slate-800 mb-2 leading-snug">${title}</p>
        <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">${description}</p>
        <div class="flex flex-wrap items-center gap-1.5">
            ${priorityHtml}
            ${datesLabelsHtml}
        <div class="flex flex-wrap items-center gap-2 mt-3">
            <button type="button" class="undo-btn rounded-md text-[11px] px-3 py-2 font-semibold transition-all duration-200 hover:scale-105 active:scale-95 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-700">
                <i class="fa-solid fa-arrow-rotate-left pointer-events-none"></i>
                <span>To Do</span>
            </button>
            <button type="button" class="completed-btn text-[11px] px-3 py-2 rounded-md font-semibold transition-all duration-200 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
                <i class="fa-solid fa-check pointer-events-none"></i>
                <span>Complete</span>
            </button>
        </div>
    </div>
    `;
}
function getCompletedHtml(taskId: string, title: string, description: string, selectedPriority: string, cardDate: string, priorityHtml: string, datesLabelsHtml: string): string {
    const isOverdue = isTaskOverdue(cardDate, true);
    const overDueOutlineClasses = isOverdue ? "outline-3 outline-red-100" : "";
    return `
        <div class="task-card min-w-0 overflow-hidden bg-white shadow-sm ${overDueOutlineClasses} border border-slate-100 hover:shadow-md hover:border-slate-200 transition-[box-shadow,border-color] duration-200 rounded-[10px] min-h-[25vh] mt-6 p-4 group"
        data-id="${taskId}"
        data-title="${title}"
        data-description="${description}"
        data-priority="${selectedPriority}"
        data-date="${cardDate}">
        <div class="flex justify-between items-center gap-2 min-w-0">
            <div class="flex items-center gap-2 min-w-0">
                <span class="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                <span class="text-2xs font-medium text-slate-400 tracking-wider">#${String(taskId).padStart(3, "0")}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-200">
                <button type="button" class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-md transition-colors">
                    <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
                </button>
                <button type="button" class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-md transition-colors">
                    <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
                </button>
            </div>
        </div>
        <p class="mb-2 mt-3 font-semibold text-slate-500 line-through leading-snug">${title}</p>
        <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">${description}</p>
        <div class="flex flex-wrap items-center gap-1.5">
            ${priorityHtml}
            <div class="bg-emerald-100 rounded-lg w-15 text-center ms-1 px-2 py-1">
                <div class="flex items-center gap-1 text-emerald-600 text-2xs font-semibold">
                    <i class="fa-solid fa-check"></i>
                    <span>DONE</span>
                </div>
            </div>
        ${datesLabelsHtml}
        <div class="flex flex-wrap items-center gap-2 mt-3">
            <button type="button" class="undo-btn rounded-md text-[11px] px-3 py-2 font-semibold transition-all duration-200 hover:scale-105 active:scale-95 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-700">
                <i class="fa-solid fa-arrow-rotate-left pointer-events-none"></i>
                <span>To Do</span>
            </button>
            <button type="button" class="start-btn rounded-md text-[11px] px-3 py-2 font-semibold transition-all duration-200 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200">
                <i class="fa-solid fa-play pointer-events-none"></i>
                <span>Start</span>
            </button>
        </div>
    </div>
    `;
}
function updateToDoCard(toDoCard: Element | null): void {
    if (toDoCard && toDoItems?.contains(toDoCard)) {
        toDoCard.remove();
        updateToDoTasks();
        localStorage.setItem(TODO_ITEMS_STORAGE_KEY, toDoItems.innerHTML);
    }
}
function updateInProgressCard(inProgressCard: Element | null): void {
    if (inProgressCard && inProgressItems?.contains(inProgressCard)) {
        inProgressCard.remove();
        updateInProgressTasks();
        localStorage.setItem(INPROGRESS_ITEMS_STORAGE_KEY, inProgressItems.innerHTML);
    }
}
function updateCompletedCard(completedCard: Element | null): void {
    if (completedCard && completedItems?.contains(completedCard)) {
        completedCard.remove();
        updateCompletedTasks();
        localStorage.setItem(COMPLETED_ITEMS_STORAGE_KEY, completedItems.innerHTML);
    }
}
function updateToDoTasks(): void {
    if (toDoTasks) {
        if (toDoItems?.children.length == 1) {
            toDoTasks.innerText = `1 Task`;
            return;
        }
        toDoTasks.innerText = `${toDoItems?.children.length} Tasks`;
    }
}
function updateInProgressTasks(): void {
    if (inProgressTasks) {
        if (inProgressItems?.children.length == 1) {
            inProgressTasks.innerText = `1 Task`;
            return;
        }
        inProgressTasks.innerText = `${inProgressItems?.children.length} Tasks`;
    }
}
function updateCompletedTasks(): void {
    if (completedTasks) {
        if (completedItems?.children.length == 1) {
            completedTasks.innerText = `1 Task`;
            return;
        }
        completedTasks.innerText = `${completedItems?.children.length} Tasks`;
    }
}
function renderAddLabel(): void {
    addLabel?.classList.remove("invisible");

    setTimeout(() => {
        addLabel?.classList.remove("-translate-y-3", "opacity-0");
    }, 50);
    setTimeout(() => {
        addLabel?.classList.add("opacity-0");
        addLabel?.classList.add("invisible");
    }, 3000);
    addLabel?.classList.add("-translate-y-3")
}
function validateTitle(): boolean {
    if (!titleInput) return false;

    const value = titleInput.value.trim();

    if (value.length == 0) {
        titleError?.classList.remove("hidden");
        titleMaxError?.classList.add("hidden");
        titleCountError?.classList.add("hidden");
        titleInput.classList.remove("border-slate-300", "focus:border-indigo-500", "focus:ring-indigo-500");
        titleInput.classList.add("border-red-500", "focus:border-red-500", "focus:ring-red-500");
        return false;
    }
    if (value.length < 3 && value.length > 0) {
        titleCountError?.classList.remove("hidden");        
        titleError?.classList.add("hidden");
        titleMaxError?.classList.add("hidden");
        titleInput.classList.remove("border-slate-300", "focus:border-indigo-500", "focus:ring-indigo-500");
        titleInput.classList.add("border-red-500", "focus:border-red-500", "focus:ring-red-500");
        return false;
    }
    if(value.length>100){
        titleMaxError?.classList.remove("hidden");        
        titleError?.classList.add("hidden");
        titleCountError?.classList.add("hidden");
        titleInput.classList.remove("border-slate-300", "focus:border-indigo-500", "focus:ring-indigo-500");
        titleInput.classList.add("border-red-500", "focus:border-red-500", "focus:ring-red-500");
        return false;
    }
    resetTitleError();
    return true;
}
titleInput?.addEventListener("input", () => {
    if (!validateTitle()) resetTitleError();
});
function resetTitleError(): void {
    titleError?.classList.add("hidden");
    titleCountError?.classList.add("hidden");
    titleMaxError?.classList.add("hidden");
    titleInput?.classList.remove("border-red-500", "focus:border-red-500", "focus:ring-red-500");
    titleInput?.classList.add("border-slate-300", "focus:border-indigo-500", "focus:ring-indigo-500");
}
function validateDate(): boolean {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const todayStr = `${year}-${month}-${day}`;
    if (dateInput?.value && dateInput.value < todayStr) {
        dateError?.classList.remove("hidden");
        dateInput?.classList.add("border-red-500", "focus:border-red-500", "focus:ring-red-500");
        dateInput?.classList.remove("border-slate-300", "focus:border-indigo-500", "focus:ring-indigo-500");
        return false;
    }
    resetdateError();
    return true;
}
function resetdateError(): void {
    dateError?.classList.add("hidden");
    dateInput?.classList.remove("border-red-500", "focus:border-red-500", "focus:ring-red-500");
    dateInput?.classList.add("border-slate-300", "focus:border-indigo-500", "focus:ring-indigo-500");
}
dateInput?.addEventListener("input", () => {
    if (!validateDate()) resetdateError();
})
function closeModal(): void {
    taskModal?.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");

    const modalTitle = taskModal?.querySelector("h2");
    if (modalTitle) modalTitle.textContent = "Create New Task";

    taskForm?.reset();

    editingCard = null;
    addBtn?.classList.remove("hidden");
    saveBtn?.classList.add("hidden");

    resetTitleError();
    resetdateError();
    if (wordCount) wordCount.textContent = "0/500";
}

if (toDoSavedItemsHtml && toDoItems) {
    toDoItems.innerHTML = toDoSavedItemsHtml;
}
if (toDoItems && toDoItems.children.length > 0) {
    toDoBody?.classList.add("hidden");
}
if (inProgressSavedItemsHtml && inProgressItems) {
    inProgressItems.innerHTML = inProgressSavedItemsHtml;
}
if (inProgressItems && inProgressItems.children.length > 0) {
    inProgressBody?.classList.add("hidden");
}
if (completedSavedItemsHtml && completedItems) {
    completedItems.innerHTML = completedSavedItemsHtml;
}
if (completedItems && completedItems.children.length > 0) {
    completedBody?.classList.add("hidden");
}
renumberAllCards();
saveAllSections();

updateToDoTasks();
updateInProgressTasks();
updateCompletedTasks();
updateTime();

function getCardNumber(card: HTMLElement): number {
    const text = card.querySelector(".tracking-wider")?.textContent ?? "";
    return Number(text.replace("#", "")) || 0;
}

function renumberAllCards(): void {
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".task-card"));

    cards.sort((a, b) => getCardNumber(a) - getCardNumber(b));

    cards.forEach((card, index) => {
        const newId = index + 1;
        card.dataset.id = String(newId);

        const label = card.querySelector(".tracking-wider");
        if (label) label.textContent = `#${String(newId).padStart(3, "0")}`;
    });

    idCounter = cards.length + 1;
    localStorage.setItem(TODO_COUNTER_STORAGE_KEY, String(idCounter));
    sortSection(toDoItems);
    sortSection(inProgressItems);
    sortSection(completedItems);
}
function sortSection(section: HTMLElement | null): void {
    if (!section) return;

    const cards = Array.from(section.children) as HTMLElement[];
    cards.sort((a, b) => getCardNumber(a) - getCardNumber(b));
    cards.forEach((card) => section.appendChild(card));
}

function saveAllSections(): void {
    if (toDoItems) {
        if (toDoItems.children.length === 0) {
            localStorage.removeItem(TODO_ITEMS_STORAGE_KEY);
        } else {
            localStorage.setItem(TODO_ITEMS_STORAGE_KEY, toDoItems.innerHTML);
        }
    }
    if (inProgressItems) {
        if (inProgressItems.children.length === 0) {
            localStorage.removeItem(INPROGRESS_ITEMS_STORAGE_KEY);
        } else {
            localStorage.setItem(INPROGRESS_ITEMS_STORAGE_KEY, inProgressItems.innerHTML);
        }
    }
    if (completedItems) {
        if (completedItems.children.length === 0) {
            localStorage.removeItem(COMPLETED_ITEMS_STORAGE_KEY);
        } else {
            localStorage.setItem(COMPLETED_ITEMS_STORAGE_KEY, completedItems.innerHTML);
        }
    }
}
function wordCounter(): void {
    if (descriptionInput && wordCount) {
        wordCount.textContent = `${descriptionInput.value.length}/500`;
    }
}
descriptionInput?.addEventListener("input", () => {
    wordCounter();
});
function formatTime(createdAtMs: number): string {
    const diffMs = Math.max(0, Date.now() - createdAtMs);
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffMinutes < 1) {
        return "Just now";
    }
    if (diffMinutes < 60) {
        return `${diffMinutes}m ago`;
    }
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) {
        return `${diffHours}hr ago`;
    }
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
}
function updateTime(): void {
    const labels = document.querySelectorAll<HTMLElement>(".time-label");

    labels.forEach((label) => {
        const created = Number(label.dataset.created);
        label.textContent = formatTime(created);
    });
}
function formatDueDate(dueDate: string): string {
    if (!dueDate) return "";
    const date = new Date(`${dueDate}T00:00:00`);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
    });
}
function getTodayStr(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function isTaskOverdue(cardDate: string | undefined, isCompleted?: boolean): boolean {
    if (isCompleted) return false;
    return Boolean(cardDate && cardDate === getTodayStr());
}

function openEditModal(card: HTMLElement): void {
    editingCard = card;
    resetTitleError();
    resetdateError();
    addBtn?.classList.add("hidden");
    saveBtn?.classList.remove("hidden");
    taskModal?.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");

    const modalTitle = taskModal?.querySelector("h2");
    if (modalTitle) modalTitle.textContent = "Edit Task";

    titleInput!.value = card.dataset.title ?? "";
    prioritySelect!.value = card.dataset.priority ?? "medium";
    dateInput!.value = card.dataset.date ?? "";
    descriptionInput!.value = card.dataset.description ?? "";

    titleInput?.focus();
    wordCounter();
}

function saveEdit(): void {
    if (!editingCard) return;

    const isTitleValid = validateTitle();
    const isDateValid = validateDate();
    if (!isTitleValid || !isDateValid) return;

    const title = titleInput?.value ?? "";
    const description = descriptionInput?.value ?? "";
    const priority = prioritySelect?.value ?? "medium";
    const date = dateInput?.value ?? "";
    const dueDate = formatDueDate(date);

    const isCompleted = completedItems?.contains(editingCard) ?? false;
    const isOverdue = isTaskOverdue(date, isCompleted);

    editingCard.dataset.title = title;
    editingCard.dataset.description = description;
    editingCard.dataset.priority = priority;
    editingCard.dataset.date = date;

    editingCard.classList.toggle("outline-red-100", isOverdue);
    editingCard.classList.toggle("outline-3", isOverdue);

    editingCard.children[1].textContent = title;
    editingCard.children[2].textContent = description;

    let badgesHtml = getPriorityHtml(priority);

    if (isCompleted) {
        badgesHtml += `
        <div class="bg-emerald-100 rounded-lg w-15 text-center ms-1 px-2 py-1">
            <div class="flex items-center gap-1 text-emerald-600 text-2xs font-semibold">
                <i class="fa-solid fa-check"></i>
                <span>DONE</span>
            </div>
        </div>`;
    } else if (isOverdue) {
        badgesHtml += `
        <div class="bg-red-100 rounded-lg text-center py-1 px-2 ms-1">
            <div class="flex items-center gap-1 text-red-600 text-2xs font-semibold whitespace-nowrap">
                <i class="fa-solid fa-triangle-exclamation shrink-0"></i>
                <span>OVERDUE</span>
            </div>
        </div>`;
    }
    editingCard.children[3].innerHTML = badgesHtml;

    const createdTime = editingCard.querySelector<HTMLElement>(".time-label")?.dataset.created ?? Date.now();
    const redText = isOverdue ? "text-red-500" : "";
    let dateHtml = "";

    if (dueDate != "") {
        dateHtml = `
        <i class="fa-regular fa-calendar ${redText}"></i>
        <span class="me-2 ${redText}">${dueDate}</span>`;
    }
    editingCard.children[4].innerHTML = `
        ${dateHtml}
        <i class="fa-regular fa-clock"></i>
        <span class="time-label" data-created="${createdTime}">Just now</span>`;

    updateTime();
    saveAllSections();
    closeModal();
}

taskForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (editingCard) {
        saveEdit();
        return;
    }
    const isTitleValid = validateTitle();
    const isDateValid = validateDate();
    if (!isTitleValid || !isDateValid) {
        return;
    }
    let title = titleInput?.value;
    let description = descriptionInput?.value;
    const dueDate = formatDueDate(dateInput?.value ?? "");
    const selectedPriority = prioritySelect?.value ?? "medium";

    let priorityHtml = getPriorityHtml(selectedPriority);
    let datesLabelsHtml = getDatesLabelsHtml(dateInput?.value, dueDate, Date.now());

    renderAddLabel();
    toDoBody?.classList.add("hidden");

    const toDoHtml = getToDoHtml(String(idCounter), title, description, selectedPriority, dateInput?.value ?? "", priorityHtml, datesLabelsHtml);
    toDoItems?.insertAdjacentHTML("beforeend", toDoHtml);

    if (toDoItems) {
        localStorage.setItem(TODO_ITEMS_STORAGE_KEY, toDoItems.innerHTML);
    }
    updateToDoTasks();
    idCounter++;
    localStorage.setItem(TODO_COUNTER_STORAGE_KEY, String(idCounter));
    closeModal();
});

toDoItems?.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest("button");

    if (!button) return;

    const todoCard = button.closest(".task-card");
    const card = button?.closest(".task-card") as HTMLElement | null;
    if (!card) return;

    if (button.classList.contains("edit-btn")) {
        openEditModal(card);
    }

    if (button.classList.contains("start-btn")) {
        const title = card.dataset.title ?? "";
        const description = card.dataset.description ?? "";
        const selectedPriority = card.dataset.priority ?? "medium";
        const cardDate = card.dataset.date ?? "";
        const dueDate = formatDueDate(cardDate);
        const createdTime = card.querySelector<HTMLElement>(".time-label")?.dataset.created ?? Date.now();

        const taskId = card.dataset.id ?? "";

        let priorityHtml = getPriorityHtml(selectedPriority);
        let datesLabelsHtml = getDatesLabelsHtml(cardDate, dueDate, createdTime);

        const inProgressHtml = getInProgressHtml(taskId, title, description, selectedPriority, cardDate, priorityHtml, datesLabelsHtml);
        inProgressItems?.insertAdjacentHTML("beforeend", inProgressHtml);

        updateTime();
        updateToDoCard(todoCard);
        inProgressBody?.classList.add("hidden");
        renumberAllCards();
        saveAllSections();
        updateInProgressTasks();
        if (toDoItems.children.length === 0) {
            toDoBody?.classList.remove("hidden");
        }
    }

    if (button.classList.contains("completed-btn")) {
        const title = card.dataset.title ?? "";
        const description = card.dataset.description ?? "";
        const selectedPriority = card.dataset.priority ?? "medium";
        const cardDate = card.dataset.date ?? "";
        const dueDate = formatDueDate(cardDate);
        const createdTime = card.querySelector<HTMLElement>(".time-label")?.dataset.created ?? Date.now();

        const taskId = card.dataset.id ?? "";

        let priorityHtml = getPriorityHtml(selectedPriority);
        let datesLabelsHtml = getDatesLabelsHtml(cardDate, dueDate, createdTime, true);

        const completedHtml = getCompletedHtml(taskId, title, description, selectedPriority, cardDate, priorityHtml, datesLabelsHtml);
        completedItems?.insertAdjacentHTML("beforeend", completedHtml);

        updateTime();
        updateToDoCard(todoCard);
        completedBody?.classList.add("hidden");
        renumberAllCards();
        saveAllSections();
        updateCompletedTasks();

        if (toDoItems.children.length === 0) {
            toDoBody?.classList.remove("hidden");
        }
    }

    if (button.classList.contains("delete-btn")) {
        if (todoCard && toDoItems?.contains(todoCard)) {
            todoCard.remove();
            renumberAllCards();
            updateToDoTasks();
            saveAllSections();

            if (toDoItems.children.length === 0) {
                toDoBody?.classList.remove("hidden");
            }
        }
    }
});
inProgressItems?.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest("button");

    if (!button) return;

    const inProgressCard = button.closest(".task-card");
    const card = button.closest(".task-card") as HTMLElement | null;
    if (!card) return;

    if (button.classList.contains("edit-btn")) {
        openEditModal(card);
    }
    if (button.classList.contains("delete-btn")) {
        card?.remove();
        renumberAllCards();
        updateInProgressTasks();
        saveAllSections();

        if (inProgressItems.children.length === 0) {
            inProgressBody?.classList.remove("hidden");
        }
    }
    if (button.classList.contains("undo-btn")) {
        const title = card.dataset.title ?? "";
        const description = card.dataset.description ?? "";
        const selectedPriority = card.dataset.priority ?? "medium";
        const cardDate = card.dataset.date ?? "";
        const dueDate = formatDueDate(cardDate);
        const createdTime = card.querySelector<HTMLElement>(".time-label")?.dataset.created ?? Date.now();
        const taskId = card.dataset.id ?? "";

        let priorityHtml = getPriorityHtml(selectedPriority);
        let datesLabelsHtml = getDatesLabelsHtml(cardDate, dueDate, createdTime);

        const toDoHtml = getToDoHtml(taskId, title, description, selectedPriority, cardDate, priorityHtml, datesLabelsHtml);
        toDoItems?.insertAdjacentHTML("beforeend", toDoHtml);

        updateTime();
        if (inProgressCard && inProgressItems?.contains(inProgressCard)) {
            inProgressCard.remove();
            updateInProgressTasks();
            localStorage.setItem(INPROGRESS_ITEMS_STORAGE_KEY, inProgressItems.innerHTML);
        }
        toDoBody?.classList.add("hidden");
        renumberAllCards();
        saveAllSections();
        updateToDoTasks();

        if (inProgressItems?.children.length === 0) {
            inProgressBody?.classList.remove("hidden");
        }
    }
    if (button.classList.contains("completed-btn")) {
        const title = card.dataset.title ?? "";
        const description = card.dataset.description ?? "";
        const selectedPriority = card.dataset.priority ?? "medium";
        const cardDate = card.dataset.date ?? "";
        const dueDate = formatDueDate(cardDate);
        const createdTime = card.querySelector<HTMLElement>(".time-label")?.dataset.created ?? Date.now();

        const taskId = card.dataset.id ?? "";

        let priorityHtml = getPriorityHtml(selectedPriority);
        let datesLabelsHtml = getDatesLabelsHtml(cardDate, dueDate, createdTime, true);

        const completedHtml = getCompletedHtml(taskId, title, description, selectedPriority, cardDate, priorityHtml, datesLabelsHtml);
        completedItems?.insertAdjacentHTML("beforeend", completedHtml);

        updateTime();
        updateInProgressCard(inProgressCard);
        completedBody?.classList.add("hidden");
        renumberAllCards();
        saveAllSections();
        updateCompletedTasks();

        if (inProgressItems.children.length === 0) {
            inProgressBody?.classList.remove("hidden");
        }
    }
});
completedItems?.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest("button");

    if (!button) return;

    const completedCard = button.closest(".task-card");
    const card = button.closest(".task-card") as HTMLElement | null;
    if (!card) return;

    if (button.classList.contains("edit-btn")) {
        openEditModal(card);
    }
    if (button.classList.contains("delete-btn")) {
        card?.remove();
        renumberAllCards();
        updateCompletedTasks();
        saveAllSections();

        if (completedItems.children.length === 0) {
            completedBody?.classList.remove("hidden");
        }
    }
    if (button.classList.contains("undo-btn")) {
        const title = card.dataset.title ?? "";
        const description = card.dataset.description ?? "";
        const selectedPriority = card.dataset.priority ?? "medium";
        const cardDate = card.dataset.date ?? "";
        const dueDate = formatDueDate(cardDate);
        const createdTime = card.querySelector<HTMLElement>(".time-label")?.dataset.created ?? Date.now();
        const taskId = card.dataset.id ?? "";

        let priorityHtml = getPriorityHtml(selectedPriority);
        let datesLabelsHtml = getDatesLabelsHtml(cardDate, dueDate, createdTime);

        const toDoHtml = getToDoHtml(taskId, title, description, selectedPriority, cardDate, priorityHtml, datesLabelsHtml);
        toDoItems?.insertAdjacentHTML("beforeend", toDoHtml);

        updateTime();
        updateCompletedCard(completedCard);
        toDoBody?.classList.add("hidden");
        renumberAllCards();
        saveAllSections();
        updateToDoTasks();

        if (completedItems?.children.length === 0) {
            completedBody?.classList.remove("hidden");
        }
    }
    if (button.classList.contains("start-btn")) {
        const title = card.dataset.title ?? "";
        const description = card.dataset.description ?? "";
        const selectedPriority = card.dataset.priority ?? "medium";
        const cardDate = card.dataset.date ?? "";
        const dueDate = formatDueDate(cardDate);
        const createdTime = card.querySelector<HTMLElement>(".time-label")?.dataset.created ?? Date.now();
        const taskId = card.dataset.id ?? "";

        let priorityHtml = getPriorityHtml(selectedPriority);
        let datesLabelsHtml = getDatesLabelsHtml(cardDate, dueDate, createdTime);

        const inProgressHtml = getInProgressHtml(taskId, title, description, selectedPriority, cardDate, priorityHtml, datesLabelsHtml);
        inProgressItems?.insertAdjacentHTML("beforeend", inProgressHtml);

        updateTime();
        updateCompletedCard(completedCard);
        inProgressBody?.classList.add("hidden");
        renumberAllCards();
        saveAllSections();
        updateInProgressTasks();

        if (completedItems.children.length === 0) {
            completedBody?.classList.remove("hidden");
        }
    }
});