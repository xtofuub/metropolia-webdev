'use strict';

const form = document.getElementById("fur");

form.addEventListener("submit", async function (evt) {
    evt.preventDefault();

    const search = form["q"].value;
    const out = document.getElementById("target");

    async function showSearch(search) {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(search)}`);
        const data = await response.json();
        out.innerHTML = "";

        for (const x of data) {
            const show = x.show;
            const art = document.createElement("article");
            const header = document.createElement("h2");
            header.textContent = show.name;

            const image = document.createElement("img");
            image.alt = show.name;
            image.src = show.image ? show.image.medium : "https://placehold.co/210x295?text=Not%20Found";

            const summary = document.createElement("div");
            summary.innerHTML = show.summary || "No summary available.";

            const url = document.createElement("a");
            url.href = show.url;
            url.target = "_blank";
            url.textContent = show.name + " TVMaze Page";

            art.append(header, image, summary, url);
            out.appendChild(art);
        }
    }

    await showSearch(search);
});
