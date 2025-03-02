const form = document.querySelector("form");

const createPost = async (e) => {
  e.preventDefault();
  const doc = {
    title: form.title.value,
    body: form.body.value,
    like: 34,
  };
  await fetch("http://localhost:3000/card", {
    method: "POST",
    body: JSON.stringify(doc),
  });
  window.location.replace("/index.html");
};

form.addEventListener("submit", createPost);
