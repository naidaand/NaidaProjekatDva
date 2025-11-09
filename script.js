
const formaTrosak = document.getElementById('formaTrosak');
const nazivTroska = document.getElementById('nazivTroska');
const iznosTroska = document.getElementById('iznosTroska');
const tijeloTabele = document.getElementById('tijeloTabele');
const ukupanIznos = document.getElementById('ukupanIznos');


let troskovi = [];


formaTrosak.addEventListener('submit', function (e) {
  e.preventDefault();

  const naziv = nazivTroska.value.trim();
  const iznos = parseFloat(iznosTroska.value);


  if (naziv === '' || isNaN(iznos) || iznos <= 0) {
    alert('Molimo unesite ispravan naziv i iznos troška!');
    return;
  }

  const trosak = { naziv, iznos };
  troskovi.push(trosak);

  azurirajTabelu();
  formaTrosak.reset();
});


function azurirajTabelu() {
  tijeloTabele.innerHTML = '';
  let ukupno = 0;

  troskovi.forEach((trosak, indeks) => {
    const red = document.createElement('tr');
    red.innerHTML = `
      <td>${trosak.naziv}</td>
      <td>${trosak.iznos.toFixed(2)}</td>
      <td>
        <button class="btn btn-danger btn-sm" onclick="obrisiTrosak(${indeks})">Obriši</button>
      </td>
    `;
    tijeloTabele.appendChild(red);
    ukupno += trosak.iznos;
  });

  ukupanIznos.textContent = ukupno.toFixed(2);
}


function obrisiTrosak(indeks) {
  troskovi.splice(indeks, 1);
  azurirajTabelu();
}
