let katalogas = []

function rodytiForma() {
  document.getElementById("forma").style.display = "block"
  document.getElementById("katalogas").style.display = "none"
}

function griztiAtgal() {
  document.getElementById("forma").style.display = "none"
  document.getElementById("katalogas").style.display = "block"
}

function pridetiPreke() {
  let pavadinimas = document.getElementById("pavadinimas").value
  let kaina = document.getElementById("kaina").value
  let nuotrauka = document.getElementById("nuotrauka").value

  // REGEX
  let pavadinimasRegex = /^[A-Za-z0-9 ]{3,}$/
  let kainaRegex = /^[0-9]+(\.[0-9]{1,2})?$/
  let urlRegex = /^https?:\/\/.+/

  if (!pavadinimasRegex.test(pavadinimas)) {
    alert("Pavadinimas turi būti bent 3 simboliai")
    return
  }

  if (!kainaRegex.test(kaina)) {
    alert("Neteisinga kaina")
    return
  }

  if (!urlRegex.test(nuotrauka)) {
    alert("Neteisingas URL")
    return
  }

  katalogas.push({ pavadinimas, kaina, nuotrauka })

  atvaizduotiKataloga()

  document.getElementById("zinute").innerText = "✅ Prekė sėkmingai įkelta!"

  document.getElementById("pavadinimas").value = ""
  document.getElementById("kaina").value = ""
  document.getElementById("nuotrauka").value = ""
}

function atvaizduotiKataloga() {
  let html = ""

  for (let i = 0; i < katalogas.length; i++) {
    html += `
            <div class="preke">
                <h3>${katalogas[i].pavadinimas}</h3>
                <p>Kaina: €${katalogas[i].kaina}</p>
                <img src="${katalogas[i].nuotrauka}">
            </div>
        `
  }

  document.getElementById("katalogas").innerHTML = html
}
