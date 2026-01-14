if (!localStorage.getItem("prekes1")) {
  localStorage.setItem("prekes1", JSON.stringify([]))
}

const forma = document.getElementById("prekesForma")
const sarasas = document.getElementById("prekiuSarasas")

forma.addEventListener("submit", function (e) {
  e.preventDefault()

  const naujaPreke = {
    id: Date.now(),
    name: document.getElementById("prekesPavadinimas").value,
    price: document.getElementById("prekesKaina").value,
    image: document.getElementById("prekesNuotrauka").value,
    location: document.getElementById("prekesVieta").value,
    description: document.getElementById("prekesAprasymas").value,
  }

  const visosPrekes = JSON.parse(localStorage.getItem("prekes1"))
  visosPrekes.push(naujaPreke)
  localStorage.setItem("prekes1", JSON.stringify(visosPrekes))

  forma.reset()

  rodytiPrekes()
})

function rodytiPrekes() {
  const visosPrekes = JSON.parse(localStorage.getItem("prekes1"))
  sarasas.innerHTML = ""

  visosPrekes.forEach(function (p) {
    sarasas.innerHTML += `
      <div class="card">
        <strong>${p.name}</strong> – ${p.price} €<br>
        ${p.location}<br>
        ${p.description}
      </div>
    `
  })
}

rodytiPrekes()
