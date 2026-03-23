async function getAllPosts(){
  let response = await fetch("http://localhost:3001/posts");
  let posts = await response.json();

  var container = document.getElementById("container");
  container.innerHTML = "";

  posts.forEach(post => {
    var row = document.createElement("tr");

    row.innerHTML = `
      <td>${post.id}</td>
      <td>${post.title}</td>
      <td>${post.body}</td>
    `;

    container.appendChild(row);
  });
}