const test = document.querySelector(".test");
const request = async () => {
  let uri = "http://localhost:3000/card?_sort=like";
  const req = await fetch(uri);
  const cards = await req.json();
  let template = "";
  cards.forEach((card) => {
    template += `
      <div class="post">
        <h2 class="post-title">${card.title}</h2>
        <span class="post-like"><small>${card.like}</small></span>
        <p class="post-body">${card.body.slice(0, 200)}</p>
        <a href="details.html?id=${card.id}" > Read More...</a>
      </div>
    `;
  });
  test.innerHTML = template;
};

window.addEventListener("DOMContentLoaded", () => request());
