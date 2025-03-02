const test = document.querySelector(".test");
const delet = document.querySelector(".delete");
const id = new URLSearchParams(window.location.search).get("id");
const requestDetails = async () => {
  const res = await fetch("http://localhost:3000/card/" + id);
  const card = await res.json();
  test.innerHTML = `
  <div class="post">
    <h2 class="post-title">${card.title}</h2>
    <p class="post-body">${card.body}</p>
    <a href="index.html">go back</a>
  </div>
  `;
};
delet.addEventListener("click", async (e) => {
  const req = await fetch("http://localhost:3000/card/" + id, {
    method: "DELETE",
  });
  window.location.replace("/index.html");
});
window.addEventListener("DOMContentLoaded", () => requestDetails());
