// app.js : 영화 배열을 다루는 함수 6개 / 배찬희(26) / 10주차
// average : 영화 배열 ⇒ 평균 평점(숫자)
const average = (list) => {
    let sum = 0;
    for (const m of list) {
        sum += m.rating;
    }
    return sum / list.length;
}
console.log("평균:", average(movies));


//영화 배열 ⇒ 평점이 가장 높은 영화 객체
const best = (list) => {
    let top = list[0];
    const max = Math.max(...list.map(m => m.rating));
    return list.find(m => m.rating === max);
}

console.log("최고:", best(movies).title);


//영화 배열, 최소 평점 ⇒ 그 이상인 영화만 담은 새 배열
const filterByRating = (list, min) => {
    return list.filter(m => m.rating >= min);
}
console.log("8점 이상:", filterByRating(movies, 8).length + "편");


//영화 배열 ⇒ 평점 높은 순으로 정렬한 새 배열(원본은 그대로)
const sortByRating = (list) => {
    return [...list].sort((a, b) => b.rating - a.rating);
}
const sorted = sortByRating(movies);
console.log("정렬 1위:", sorted[0].title, "/ 원본 1번:", movies[0].title);


//날짜 문자열 ⇒ 올해까지 몇 년(숫자)
const yearsSince = (dateStr) => {
    return new Date().getFullYear() - new Date(dateStr).getFullYear();
}
console.log(yearsSince(movies[0].date) + "년 전 개봉");


//포스터 경로, 크기 ⇒ TMDB 이미지 주소(문자열)
const posterUrl = (path, size) => {
    return "https://image.tmdb.org/t/p/" + size + path;
}
console.log(posterUrl(movies[0].poster, "w342"));


// renderCards : 영화 배열 ⇒ 보드에 카드 생성(반환값 없음)
function renderCards(list) {
  const board = document.querySelector(".board");
  board.innerHTML = "";

  for (const m of list) {
    const card = document.createElement("article");
    card.className = "card";
    card.setAttribute("data-type", m.type);
    card.setAttribute("data-title", m.title);

    if (m.rating >= 8) {
      card.classList.add("hot");
    }

    let posterHtml = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${m.title} 포스터">`;
    if (m.poster === null) {
      card.classList.add("no-poster");
      posterHtml = `<div class="poster-fallback">${m.title[0]}</div>`;
    }

    const rankHtml = m.type === "boxoffice" ? `<span class="rank">${m.rank}</span>` : "";

    card.innerHTML = `
      ${rankHtml}
      ${posterHtml}
      <span class="badge">${m.rating}</span>
      <div class="info">
        <h3>${m.title}</h3>
        <p class="year">${m.year}</p>
        <button class="like" type="button">♥</button>
      </div>
    `;

    board.appendChild(card);
  }

  document.getElementById("count").textContent = list.length + "편";
  updateLikeCount();
  if (list.length === 0) {
    board.classList.add("is-empty");
  } else {
    board.classList.remove("is-empty");
  }
}


// sortBy : 영화 배열, 키 이름, 내림차순 여부 ⇒ 정렬한 새 배열(원본은 그대로)
function sortBy(list, key, desc) {
    const copy = [...list];
    copy.sort((a, b) => {
        if (typeof a[key] === "string") return a[key].localeCompare(b[key]);
        return a[key] - b[key];
    });
    if (desc) copy.reverse();
    return copy;
}

function getView(list) {
  const qInput = document.getElementById("q");
  const typeSelect = document.getElementById("type");
  const sortSelect = document.getElementById("sort");

  const query = (qInput ? qInput.value : "").trim().toLowerCase();
  const selectedType = typeSelect ? typeSelect.value : "all";
  const sortValue = sortSelect ? sortSelect.value : "default";

  let result = [...list];

  if (selectedType && selectedType !== "all") {
    result = result.filter((m) => m.type === selectedType);
  }

  if (query) {
    result = result.filter(
      (m) =>
        m.title.toLowerCase().includes(query) ||
        (m.overview && m.overview.toLowerCase().includes(query))
    );
  }

  if (sortValue === "rating-desc") {
    result = sortBy(result, "rating", true);
  } else if (sortValue === "year-desc") {
    result = sortBy(result, "year", true);
  } else if (sortValue === "title-asc") {
    result = sortBy(result, "title", false);
  }

  return result;
}

function refresh() {
  const view = getView(movies);
  renderCards(view);
  syncLikedButtons();
}

// applySort : 선택 상자 값으로 정렬해서 다시 그리기(반환값 없음)
function applySort() {
    renderCards(getView());
}
applySort();


document.getElementById("q").addEventListener("input", (e) => {
    renderCards(getView());
});

function getView() {
    const keyword = document.getElementById("q").value.trim().toLowerCase();
    const found = movies.filter(m => m.title.toLowerCase().includes(keyword));
    const key = document.getElementById("sort").value;
    return sortBy(found, key, key !== "title");
}

document.getElementById("sort").addEventListener("change", applySort);

document.querySelector(".board").addEventListener("click", (e) => {
    //첫 번째 값(this)은 <div class="board" id="board">...</div>으로 잡힘
    //두 번째 값(e.target)은 <button class="like liked" type="button">♥</button>으로 그대로 잡힘
    if
        (e.target.classList.contains("like")) { e.target.classList.toggle("liked"); updateLikeCount(); }
});

function updateLikeCount() {
    document.getElementById("likeCount").textContent =
    document.querySelectorAll(".liked").length;
}

document.getElementById("q").addEventListener("keydown", (e) => { if (e.key === "Escape") 
{ e.target.value = ""; renderCards(getView()); } });



