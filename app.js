// app.js : 영화 배열을 다루는 함수 6개 / 배찬희(26) / 10주차

function posterUrl(path, size) {
    return "https://image.tmdb.org/t/p/" + size + path;
}


function search(list, keyword) {
    const q = keyword.trim().toLowerCase();
    return list.filter(m => m.title.toLowerCase().includes(q));
}


function sortBy(list, key, desc) {
    const copy = [...list];
    copy.sort((a, b) => {
        if (typeof a[key] === "string") return a[key].localeCompare(b[key]);
        return a[key] - b[key];
    });
    if (desc) copy.reverse();
    return copy;
}


const liked = JSON.parse(localStorage.getItem("liked") || "[]");
function saveLiked() {
    localStorage.setItem("liked", JSON.stringify(liked));
}

const dialog = document.getElementById("detail");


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
        const likeClass = liked.includes(m.title) ? "like liked" : "like";

        card.innerHTML = `
            ${rankHtml}
            ${posterHtml}
            <span class="badge">${m.rating}</span>
            <div class="info">
                <h3>${m.title}</h3>
                <p class="year">${m.year}</p>
                <button class="${likeClass}" type="button">♥</button>
            </div>
        `;

        board.appendChild(card);
    }

    document.getElementById("count").textContent = list.length + "편";
    document.getElementById("likeCount").textContent = liked.length;

    if (list.length === 0) {
        board.classList.add("is-empty");
    } else {
        board.classList.remove("is-empty");
    }
}


function getView() {
    const keyword = document.getElementById("q").value;
    const type = document.querySelector('input[name="type"]:checked').value;
    const key = document.getElementById("sort").value;

    let result = search(movies, keyword);
    if (type !== "all") {
        result = result.filter(m => m.type === type);
    }
    return sortBy(result, key, key !== "title");
}


function refresh() {
    renderCards(getView());
}


function openDetail(title) {
    const m = movies.find(item => item.title === title);
    if (!m) return;

    const detailBody = document.getElementById("detailBody");
    const posterImg = m.poster
        ? `<img src="${posterUrl(m.poster, "w500")}" alt="${m.title} 포스터">`
        : `<div class="poster-fallback">${m.title[0]}</div>`;

    detailBody.innerHTML = `
        ${posterImg}
        <h2>${m.title}</h2>
        <p>개봉일: ${m.date}</p>
        <p>평점: ${m.rating}</p>
        <p>${m.overview}</p>
    `;

    dialog.showModal();
}

refresh();

document.getElementById("q").addEventListener("input", refresh);
document.getElementById("q").addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        e.target.value = "";
        refresh();
    }
});
document.getElementById("sort").addEventListener("change", refresh);
document.getElementById("typeFilter").addEventListener("change", refresh);

document.querySelector(".board").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    //첫 번째 값(this)은 <div class="board" id="board">...</div>으로 잡힘
    //두 번째 값(e.target)은 <button class="like liked" type="button">♥</button>으로 그대로 잡힘
    if (!card) return;

    const title = card.getAttribute("data-title");

    if (e.target.closest(".like")) {
        const i = liked.indexOf(title);
        if (i === -1) liked.push(title);
        else liked.splice(i, 1);
        saveLiked();
        refresh();
        return;
    }

    openDetail(title);
});

document.getElementById("closeDetail").addEventListener("click", () => {
    dialog.close();
});