/* ========================================
   MOVIESHELF
   Movie & Book Collection Manager
   ======================================== */

/* ========================================
   1. PRE-LOADED COLLECTION
   ======================================== */

const defaultItems = [
  {
    id: 1,
    title: "Inception",
    type: "movie",
    genre: "Sci-Fi",
    rating: 4.8,
    status: "completed",
    notes: "A mind-bending science-fiction thriller.",
  },
  {
    id: 2,
    title: "Interstellar",
    type: "movie",
    genre: "Sci-Fi",
    rating: 4.9,
    status: "completed",
    notes: "An emotional journey through space and time.",
  },
  {
    id: 3,
    title: "The Dark Knight",
    type: "movie",
    genre: "Action",
    rating: 4.9,
    status: "completed",
    notes: "A powerful superhero crime thriller.",
  },
  {
    id: 4,
    title: "Dune",
    type: "movie",
    genre: "Sci-Fi",
    rating: 4.7,
    status: "watchlist",
    notes: "A visually impressive adaptation of the classic novel.",
  },
  {
    id: 5,
    title: "The Matrix",
    type: "movie",
    genre: "Sci-Fi",
    rating: 4.7,
    status: "completed",
    notes: "A classic exploration of reality and technology.",
  },
  {
    id: 6,
    title: "Avengers: Endgame",
    type: "movie",
    genre: "Action",
    rating: 4.5,
    status: "completed",
    notes: "A major conclusion to an era of superhero storytelling.",
  },
  {
    id: 7,
    title: "Spider-Man: Into the Spider-Verse",
    type: "movie",
    genre: "Animation",
    rating: 4.8,
    status: "completed",
    notes: "Stylish animation combined with an engaging superhero story.",
  },
  {
    id: 8,
    title: "The Shawshank Redemption",
    type: "movie",
    genre: "Drama",
    rating: 4.9,
    status: "completed",
    notes: "A story about hope, friendship, and perseverance.",
  },
  {
    id: 9,
    title: "The Lord of the Rings",
    type: "movie",
    genre: "Fantasy",
    rating: 4.9,
    status: "watchlist",
    notes: "An epic fantasy adventure.",
  },
  {
    id: 10,
    title: "Parasite",
    type: "movie",
    genre: "Thriller",
    rating: 4.6,
    status: "watchlist",
    notes: "A layered social thriller with dark humor.",
  },
  {
    id: 11,
    title: "Atomic Habits",
    type: "book",
    genre: "Self-Development",
    rating: 4.7,
    status: "completed",
    notes: "A practical approach to building better habits.",
  },
  {
    id: 12,
    title: "The Alchemist",
    type: "book",
    genre: "Fiction",
    rating: 4.5,
    status: "completed",
    notes: "A philosophical story about purpose and following your dreams.",
  },
  {
    id: 13,
    title: "Clean Code",
    type: "book",
    genre: "Programming",
    rating: 4.6,
    status: "watchlist",
    notes: "A guide to writing readable and maintainable software.",
  },
  {
    id: 14,
    title: "The Pragmatic Programmer",
    type: "book",
    genre: "Programming",
    rating: 4.8,
    status: "watchlist",
    notes: "Practical principles for becoming a better developer.",
  },
  {
    id: 15,
    title: "Deep Work",
    type: "book",
    genre: "Productivity",
    rating: 4.6,
    status: "completed",
    notes: "Strategies for improving concentration and focused work.",
  },
  {
    id: 16,
    title: "The Psychology of Money",
    type: "book",
    genre: "Finance",
    rating: 4.7,
    status: "completed",
    notes: "Lessons about behavior, money, and long-term thinking.",
  },
  {
    id: 17,
    title: "Eloquent JavaScript",
    type: "book",
    genre: "Programming",
    rating: 4.5,
    status: "watchlist",
    notes: "A practical introduction to JavaScript programming.",
  },
  {
    id: 18,
    title: "Don't Make Me Think",
    type: "book",
    genre: "Design",
    rating: 4.6,
    status: "completed",
    notes: "A classic introduction to usability and web design.",
  },
  {
    id: 19,
    title: "The Design of Everyday Things",
    type: "book",
    genre: "Design",
    rating: 4.5,
    status: "watchlist",
    notes: "Explores how thoughtful design improves everyday experiences.",
  },
  {
    id: 20,
    title: "Rich Dad Poor Dad",
    type: "book",
    genre: "Finance",
    rating: 4.2,
    status: "completed",
    notes: "A popular introduction to personal finance concepts.",
  },
  {
    id: 21,
    title: "The Social Network",
    type: "movie",
    genre: "Drama",
    rating: 4.3,
    status: "completed",
    notes: "A dramatized story about the origins of Facebook.",
  },
  {
    id: 22,
    title: "Ford v Ferrari",
    type: "movie",
    genre: "Drama",
    rating: 4.5,
    status: "watchlist",
    notes: "A competitive story about engineering and motorsport.",
  },
  {
    id: 23,
    title: "Hidden Figures",
    type: "movie",
    genre: "Drama",
    rating: 4.6,
    status: "completed",
    notes: "The inspiring story of brilliant mathematicians at NASA.",
  },
  {
    id: 24,
    title: "The Martian",
    type: "movie",
    genre: "Sci-Fi",
    rating: 4.6,
    status: "completed",
    notes: "A resourceful astronaut fights to survive on Mars.",
  },
  {
    id: 25,
    title: "Whiplash",
    type: "movie",
    genre: "Drama",
    rating: 4.7,
    status: "watchlist",
    notes: "An intense story about ambition and artistic excellence.",
  },
  {
    id: 26,
    title: "Sapiens",
    type: "book",
    genre: "History",
    rating: 4.6,
    status: "watchlist",
    notes: "A broad exploration of human history and civilization.",
  },
  {
    id: 27,
    title: "Zero to One",
    type: "book",
    genre: "Business",
    rating: 4.4,
    status: "completed",
    notes: "Ideas about startups, innovation, and building new businesses.",
  },
  {
    id: 28,
    title: "Show Your Work",
    type: "book",
    genre: "Creativity",
    rating: 4.4,
    status: "watchlist",
    notes: "Encourages creatives to share their process and work.",
  },
  {
    id: 29,
    title: "The Lean Startup",
    type: "book",
    genre: "Business",
    rating: 4.3,
    status: "completed",
    notes: "A framework for developing products through experimentation.",
  },
  {
    id: 30,
    title: "Thinking, Fast and Slow",
    type: "book",
    genre: "Psychology",
    rating: 4.5,
    status: "watchlist",
    notes: "Explores two different systems involved in human thinking.",
  },
];

/* ========================================
   2. DOM ELEMENTS
   ======================================== */

const collectionGrid = document.getElementById("collection-grid");

const emptyState = document.getElementById("empty-state");

const searchInput = document.getElementById("search-input");

const typeFilter = document.getElementById("type-filter");

const statusFilter = document.getElementById("status-filter");

const ratingFilter = document.getElementById("rating-filter");

const totalCount = document.getElementById("total-count");

const completedCount = document.getElementById("completed-count");

const watchlistCount = document.getElementById("watchlist-count");

const resultsCount = document.getElementById("results-count");

const addItemButton = document.getElementById("add-item-btn");

const emptyAddButton = document.getElementById("empty-add-btn");

const modal = document.getElementById("item-modal");

const modalCloseButton = document.getElementById("modal-close");

const cancelButton = document.getElementById("cancel-btn");

const itemForm = document.getElementById("item-form");

const modalTitle = document.getElementById("modal-title");

const titleInput = document.getElementById("item-title");

const typeInput = document.getElementById("item-type");

const genreInput = document.getElementById("item-genre");

const ratingInput = document.getElementById("item-rating");

const statusInput = document.getElementById("item-status");

const notesInput = document.getElementById("item-notes");

/* ========================================
   3. APPLICATION STATE
   ======================================== */

const STORAGE_KEY = "movieshelf-items";

let items = loadItems();

let editingItemId = null;

/* ========================================
   4. LOCAL STORAGE
   ======================================== */

function loadItems() {
  const savedItems = localStorage.getItem(STORAGE_KEY);

  if (!savedItems) {
    return [...defaultItems];
  }

  try {
    return JSON.parse(savedItems);
  } catch (error) {
    console.error("Unable to load saved collection:", error);

    return [...defaultItems];
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

/* ========================================
   5. INITIAL RENDER
   ======================================== */

function initializeApp() {
  renderCollection();
  updateStatistics();
}

initializeApp();

/* ========================================
   6. FILTERING
   ======================================== */

function getFilteredItems() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const selectedType = typeFilter.value;

  const selectedStatus = statusFilter.value;

  const selectedRating = ratingFilter.value;

  return items.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm);

    const matchesType = selectedType === "all" || item.type === selectedType;

    const matchesStatus =
      selectedStatus === "all" || item.status === selectedStatus;

    const matchesRating =
      selectedRating === "all" || item.rating >= Number(selectedRating);

    return matchesSearch && matchesType && matchesStatus && matchesRating;
  });
}

/* ========================================
   7. RENDER COLLECTION
   ======================================== */

function renderCollection() {
  const filteredItems = getFilteredItems();

  collectionGrid.innerHTML = "";

  resultsCount.textContent = `${filteredItems.length} ${
    filteredItems.length === 1 ? "item" : "items"
  }`;

  if (filteredItems.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filteredItems.forEach((item) => {
    const card = createItemCard(item);

    collectionGrid.appendChild(card);
  });
}

/* ========================================
   8. CREATE ITEM CARD
   ======================================== */

function createItemCard(item) {
  const article = document.createElement("article");

  article.className = "collection-card";

  const typeLabel = item.type === "movie" ? "Movie" : "Book";

  const typeIcon = item.type === "movie" ? "🎬" : "📚";

  const statusLabel =
    item.status === "completed"
      ? item.type === "movie"
        ? "Watched"
        : "Read"
      : item.type === "movie"
        ? "Watchlist"
        : "Reading List";

  const statusClass =
    item.status === "completed" ? "status-completed" : "status-watchlist";

  article.innerHTML = `
    <div class="card-visual">
      <div
        class="card-type-icon"
        aria-hidden="true"
      >
        ${typeIcon}
      </div>
    </div>

    <div class="card-content">

      <div class="card-meta">
        <span class="card-type">
          ${typeLabel}
        </span>

        <span class="card-rating">
          ★ ${item.rating.toFixed(1)}
        </span>
      </div>

      <h3>${escapeHtml(item.title)}</h3>

      <p class="card-genre">
        ${escapeHtml(item.genre)}
      </p>

      <p class="card-notes">
        ${escapeHtml(item.notes)}
      </p>

      <span class="status-badge ${statusClass}">
        ${statusLabel}
      </span>

      <div class="card-actions">

        <button
          type="button"
          class="card-action"
          data-action="edit"
          data-id="${item.id}"
        >
          Edit
        </button>

        <button
          type="button"
          class="card-action delete"
          data-action="delete"
          data-id="${item.id}"
        >
          Delete
        </button>

      </div>

    </div>
  `;

  return article;
}

/* ========================================
   9. HTML ESCAPING
   ======================================== */

function escapeHtml(value) {
  const div = document.createElement("div");

  div.textContent = value;

  return div.innerHTML;
}

/* ========================================
   10. STATISTICS
   ======================================== */

function updateStatistics() {
  const completedItems = items.filter((item) => item.status === "completed");

  const watchlistItems = items.filter((item) => item.status === "watchlist");

  totalCount.textContent = items.length;

  completedCount.textContent = completedItems.length;

  watchlistCount.textContent = watchlistItems.length;
}

/* ========================================
   11. OPEN ADD MODAL
   ======================================== */

function openAddModal() {
  editingItemId = null;

  modalTitle.textContent = "Add Item";

  itemForm.reset();

  modal.showModal();

  titleInput.focus();
}

/* ========================================
   12. OPEN EDIT MODAL
   ======================================== */

function openEditModal(itemId) {
  const item = items.find((currentItem) => currentItem.id === itemId);

  if (!item) {
    return;
  }

  editingItemId = itemId;

  modalTitle.textContent = "Edit Item";

  titleInput.value = item.title;

  typeInput.value = item.type;

  genreInput.value = item.genre;

  ratingInput.value = item.rating;

  statusInput.value = item.status;

  notesInput.value = item.notes;

  modal.showModal();

  titleInput.focus();
}

/* ========================================
   13. CLOSE MODAL
   ======================================== */

function closeModal() {
  modal.close();

  editingItemId = null;

  itemForm.reset();
}

/* ========================================
   14. SAVE FORM
   ======================================== */

function handleFormSubmit(event) {
  event.preventDefault();

  const title = titleInput.value.trim();

  const type = typeInput.value;

  const genre = genreInput.value.trim();

  const rating = Number(ratingInput.value);

  const status = statusInput.value;

  const notes = notesInput.value.trim();

  if (!title || !genre || !rating || rating < 1 || rating > 5) {
    return;
  }

  const itemData = {
    title,
    type,
    genre,
    rating,
    status,
    notes,
  };

  if (editingItemId !== null) {
    updateItem(editingItemId, itemData);
  } else {
    addItem(itemData);
  }

  saveItems();

  renderCollection();
  updateStatistics();

  closeModal();
}

/* ========================================
   15. ADD ITEM
   ======================================== */

function addItem(itemData) {
  const newItem = {
    id: Date.now(),
    ...itemData,
  };

  items.unshift(newItem);
}

/* ========================================
   16. UPDATE ITEM
   ======================================== */

function updateItem(itemId, itemData) {
  items = items.map((item) => {
    if (item.id !== itemId) {
      return item;
    }

    return {
      ...item,
      ...itemData,
    };
  });
}

/* ========================================
   17. DELETE ITEM
   ======================================== */

function deleteItem(itemId) {
  const item = items.find((currentItem) => currentItem.id === itemId);

  if (!item) {
    return;
  }

  const confirmed = window.confirm(
    `Delete "${item.title}" from your collection?`,
  );

  if (!confirmed) {
    return;
  }

  items = items.filter((currentItem) => currentItem.id !== itemId);

  saveItems();

  renderCollection();
  updateStatistics();
}

/* ========================================
   18. CARD ACTIONS
   ======================================== */

function handleCardAction(event) {
  const button = event.target.closest("[data-action]");

  if (!button) {
    return;
  }

  const action = button.dataset.action;

  const itemId = Number(button.dataset.id);

  if (action === "edit") {
    openEditModal(itemId);
  }

  if (action === "delete") {
    deleteItem(itemId);
  }
}

/* ========================================
   19. EVENT LISTENERS
   ======================================== */

searchInput.addEventListener("input", renderCollection);

typeFilter.addEventListener("change", renderCollection);

statusFilter.addEventListener("change", renderCollection);

ratingFilter.addEventListener("change", renderCollection);

addItemButton.addEventListener("click", openAddModal);

emptyAddButton.addEventListener("click", openAddModal);

modalCloseButton.addEventListener("click", closeModal);

cancelButton.addEventListener("click", closeModal);

itemForm.addEventListener("submit", handleFormSubmit);

collectionGrid.addEventListener("click", handleCardAction);

/* ========================================
   20. CLOSE MODAL WITH ESCAPE
   ======================================== */

modal.addEventListener("close", () => {
  editingItemId = null;
});
