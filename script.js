const IMAGES = [
  "images/img1.jpg",
  "images/img2.jpg",
  "images/img3.jpg",
  "images/img4.jpg",
  "images/img5.jpg",
  "images/img6.jpg",
  "images/img7.jpg",
  "images/img8.jpg",
];

let currentView = "grid";

const flatpickrConfig = {
  dateFormat: "d.m.Y",
  allowInput: false,
  disableMobile: true,
  locale: {
    firstDayOfWeek: 1,
  },
};

const fpFrom = flatpickr("#fromInput", {
  ...flatpickrConfig,
  onChange(selectedDates) {
    if (selectedDates[0]) {
      fpTo.set("minDate", selectedDates[0]);
    }
  },
});

const fpTo = flatpickr("#toInput", {
  ...flatpickrConfig,
  onChange(selectedDates) {
    if (selectedDates[0]) {
      fpFrom.set("maxDate", selectedDates[0]);
    }
  },
});

document
  .getElementById("triggerFrom")
  .addEventListener("click", () => fpFrom.toggle());
document
  .getElementById("triggerTo")
  .addEventListener("click", () => fpTo.toggle());

document.getElementById("clearFrom").addEventListener("click", () => {
  fpFrom.clear();
  fpTo.set("minDate", null);
});
document.getElementById("clearTo").addEventListener("click", () => {
  fpTo.clear();
  fpFrom.set("maxDate", null);
});

function setView(v) {
  currentView = v;
  document.getElementById("gridBtn").className =
    v === "grid" ? "view-btn active" : "view-btn";
  document.getElementById("listBtn").className =
    v === "list" ? "view-btn active" : "view-btn";

  const container = document.getElementById("postsContainer");
  const cards = [...container.querySelectorAll(".post-card")];

  if (v === "grid") {
    container.innerHTML = '<div class="posts-grid" id="gridView"></div>';
    const grid = container.querySelector(".posts-grid");
    cards.forEach((c) => {
      convertCardToGrid(c);
      grid.appendChild(c);
    });
  } else {
    container.innerHTML = '<div class="posts-list" id="listView"></div>';
    const list = container.querySelector(".posts-list");
    cards.forEach((c) => {
      convertCardToList(c);
      list.appendChild(c);
    });
  }
}

function convertCardToGrid(card) {
  const img = card.querySelector("img").src;
  const likes = card.querySelector(".likes")?.textContent || "128";
  const comments = card.querySelector(".comments")?.textContent || "31";
  card.innerHTML = `<img loading="lazy" class="post-img" src="${img}" alt="post">
     <div class="post-meta">
       <div class="post-dates"><span>Today</span><span>9-08-2016</span></div>
       <div class="post-stats">
         <div class="post-stat-col">
           <div class="post-stat-item"><img src="images/like.svg"><span class="likes">${likes}</span></div>
           <div class="post-stat-item"><img src="images/comment.svg"><span class="comments">${comments}</span></div>
         </div>
         <div class="post-stat-col">
           <div class="post-stat-item"><img src="images/like.svg"><span>67</span></div>
           <div class="post-stat-item"><img src="images/comment.svg"><span>22</span></div>
         </div>
       </div>
       <div class="post-upload"><span>Image upload</span><span class="post2">11-04-2016</span></div>
     </div>`;
}

function convertCardToList(card) {
  const img = card.querySelector("img").src;
  const likes = card.querySelector(".likes")?.textContent || "128";
  const comments = card.querySelector(".comments")?.textContent || "31";
  card.innerHTML = `<div class="list-row">
       <img loading="lazy" class="list-thumb" src="${img}" alt="post">
       <div class="list-info">
         <div class="list-top-row">
           <span class="list-date-today">Today</span>
           <span class="list-date-posted">9-08-2016</span>
           <span class="list-upload-label">Image upload</span>
         </div>
         <div class="list-bottom-row">
           <div class="list-stat-group">
             <div class="list-stat-item"><img src="images/like.svg"><span class="likes">${likes}</span></div>
             <div class="list-stat-item"><img src="images/comment.svg"><span class="comments">${comments}</span></div>
           </div>
           <div class="list-stat-group">
             <div class="list-stat-item"><img src="images/like.svg"><span>67</span></div>
             <div class="list-stat-item"><img src="images/comment.svg"><span>22</span></div>
           </div>
           <span class="list-upload-date">11-04-2016</span>
         </div>
       </div>
     </div>`;
}

function loadMore() {
  const wrapper = document.querySelector(".posts-grid, .posts-list");
  const currentCount = document.querySelectorAll(".post-card").length;

  for (let i = 0; i < 4; i++) {
    const id = currentCount + i;
    const img = IMAGES[id % IMAGES.length];
    const card = document.createElement("div");
    card.className = "post-card";
    card.dataset.id = id;
    card.innerHTML = `<img loading="lazy" src="${img}" alt="post">
                      <span class="likes">128</span>
                      <span class="comments">31</span>`;
    currentView === "grid" ? convertCardToGrid(card) : convertCardToList(card);
    wrapper.appendChild(card);
  }
}
