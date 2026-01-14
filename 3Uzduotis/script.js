var prekes = []

function rodytiPrekes() {
  var productList = document.getElementById("productList")
  productList.innerHTML = ""

  prekes.sort((a, b) => a.price - b.price)

  for (var i = 0; i < prekes.length; i++) {
    var p = prekes[i]
    var div = document.createElement("div")
    div.className = "card"

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>Kaina: ${p.price} €</p>
      <p>Pardavimo vieta: ${p.location}</p>
      <button class="detalesBtn" data-id="${p.id}">Peržiūrėti / Ištrinti</button>
    `
    productList.appendChild(div)
  }
}

var form = document.getElementById("addForm")
form.onsubmit = function (e) {
  e.preventDefault()

  var naujaPreke = {
    id: Date.now(),
    name: document.getElementById("name").value,
    price: parseFloat(document.getElementById("price").value),
    image: document.getElementById("image").value,
    location: document.getElementById("location").value,
    description: document.getElementById("description").value,
  }

  var egzistuoja = prekes.some((p) => p.name === naujaPreke.name)
  if (!egzistuoja) {
    prekes.push(naujaPreke)
    form.reset()
    rodytiPrekes()
  } else {
    alert("Tokia prekė jau yra kataloge!")
  }
}

document.getElementById("productList").onclick = function (e) {
  if (e.target && e.target.classList.contains("detalesBtn")) {
    var id = e.target.getAttribute("data-id")
    var p = prekes.find((x) => x.id == id)
    if (!p) return

    var detalesDiv = document.getElementById("prekeDetales")
    detalesDiv.innerHTML = `
      <h2>${p.name}</h2>
      <img src="${p.image}" alt="${p.name}">
      <p><b>Kaina:</b> ${p.price} €</p>
      <p><b>Pardavimo vieta:</b> ${p.location}</p>
      <p><b>Aprašymas:</b> ${p.description}</p>
      <button id="trintiBtn">🗑 Ištrinti prekę</button>
      <button id="uzdarytiBtn">Grįžti į katalogą</button>
    `

    document.getElementById("trintiBtn").onclick = function () {
      prekes = prekes.filter((x) => x.id != id)
      rodytiPrekes()
      detalesDiv.innerHTML = "<h2>Prekė buvo pašalinta iš katalogo</h2>"
    }

    document.getElementById("uzdarytiBtn").onclick = function () {
      detalesDiv.innerHTML = ""
    }
  }
}

rodytiPrekes()
