async function getAllUsers(){
  let response = await fetch("http://localhost:3001/users")
  let users = await response.json();

  var container = document.getElementById("container");
  container.innerHTML = "";

  users.forEach(user => {
    var row = document.createElement("tr");

    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.firstName}</td>
      <td>${user.email}</td>
    `;

    container.appendChild(row);
  });
}

