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

// const test2 = document.querySelector(".test2");
// const requestpost = async () => {
//   let request = await fetch("http://localhost:3000/posts");
//   const req = await request.json();
//   let tem = "";
//   req.forEach((post) => {
//     tem += `
//     <div class="post">
//         <h2 class="post-title">${post.title}</h2>
//         <p class="post-body">${post.body.slice(0, 200)}</p>
//         <a href="details.html?id=${post.id}" > Read More...</a>
//       </div>
//     `;
//   });
//   test2.innerHTML = tem;
// };
// window.addEventListener("DOMContentLoaded", () => requestpost());
const test2 = document.querySelector(".test2");

const requestpost = async () => {
  let url = await fetch("http://localhost:3000/posts?_sort=like&_order=desc");
  const req = await url.json();
  let tem = "";
  req.forEach((post) => {
    tem += `
    <div class="post">
      <h1 class="post-title">${post.title}</h1>
      <span class="post-like"><small>${post.like}</small></span>
      <p class="post-body">${post.body.slice(0, 220)}</p>
      <a href="details.html?id=${post.id}">Read more</a>
    </div>
    `;
  });
  test2.innerHTML = tem;
};

window.addEventListener("DOMContentLoaded", () => requestpost());
