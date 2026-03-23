async function getAllCarts(){
  let response = await fetch("http://localhost:3001/carts");
  let carts = await response.json();

  var container = document.getElementById("container");
  container.innerHTML = "";

  carts.forEach(cart => {
    cart.products.forEach(p => {
      var row = document.createElement("tr");

      row.innerHTML = `
        <td>${cart.id}</td>
        <td>${p.title}</td>
        <td>${p.price}</td>
      `;

      container.appendChild(row);
    });
  });
}