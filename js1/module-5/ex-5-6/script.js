'use strict';

const form = document.getElementById("form");
const out = document.getElementById("out");

form.addEventListener("submit", function (evt) {
    evt.preventDefault();
    const search = form["q"].value;

    async function getJokes(query) {
        const request = await fetch(`https://api.chucknorris.io/jokes/search?query=${encodeURIComponent(query)}`);
        const data = await request.json();

        out.textContent = "";
        for (const joke of data.result) {
            const item = document.createElement("li");
            item.textContent = joke.value;
            out.append(item);
        }
    }

    getJokes(search);
});
