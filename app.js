// const arrows = document.querySelector(".arrow");
// const movieList = document.querySelector(".movie-list");

// arrows.forEach((arrow, i) => {
//     const movieIteam = movieList[i].querySelectorALL("img").length;
// });
// console.log(arrows)

const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");

arrows.forEach((arrow, i) => {
    const itemNumber = movieLists[i].querySelectorAll("img").length;
    let clickCounter = 10;
    arrow.addEventListener("click", () => {
        clickCounter++;
        if (itemNumber - 5 + clickCounter <= itemNumber) {
            movieLists[i].style.transform = `translateX(${
                movieLists[i].computedStyleMap().get("transform")[0].x.value - 200
            }px)`;
        } else {
            movieLists[i].style.transform = "translateX(0)";
            clickCounter = 0;
        }
    });

    console.log(movieLists[i].querySelectorAll("img").length);
});

const ball = document.querySelector(".toggle-dot");
const items = document.querySelectorAll(".container, .sidebar, .sidebar-container, .header, .toggle, body");

ball.addEventListener("click", () => {
    items.forEach(item => {
        item.classList.toggle("active");
    });
    ball.classList.toggle("active")
});

// document.getElementById(search).onclick = function() {
//     document.querySelector(".search-box").style.opacity = "1";
// }

const searchBtn   = document.getElementById("search");           
const searchBox   = document.querySelector(".search-box");       
const searchInput = document.querySelector(".search-box .search-text"); 
const overlay     = document.querySelector(".overlay");


searchBtn.addEventListener("click", () => {
  const active = searchBox.classList.toggle("visible");
  overlay.classList.toggle("active", active);
  if (active) searchInput.focus();
});


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchBox.classList.remove("visible");
    overlay.classList.remove("active");
  }
});


overlay.addEventListener("click", () => {
  searchBox.classList.remove("visible");
  overlay.classList.remove("active");
});


