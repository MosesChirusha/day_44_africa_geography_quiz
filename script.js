const capitals = {
Algeria:"Algiers",
Angola:"Luanda",
Benin:"Porto-Novo",
Botswana:"Gaborone",
BurkinaFaso:"Ouagadougou",
Burundi:"Gitega",
Cameroon:"Yaounde",
CapeVerde:"Praia",
CentralAfricanRepublic:"Bangui",
Chad:"N'Djamena",
Comoros:"Moroni",
DRC:"Kinshasa",
Djibouti:"Djibouti",
Egypt:"Cairo",
EquatorialGuinea:"Malabo",
Eritrea:"Asmara",
Eswatini:"Mbabane",
Ethiopia:"Addis Ababa",
Gabon:"Libreville",
Gambia:"Banjul",
Ghana:"Accra",
Guinea:"Conakry",
GuineaBissau:"Bissau",
IvoryCoast:"Yamoussoukro",
Kenya:"Nairobi",
Lesotho:"Maseru",
Liberia:"Monrovia",
Libya:"Tripoli",
Madagascar:"Antananarivo",
Malawi:"Lilongwe",
Mali:"Bamako",
Mauritania:"Nouakchott",
Mauritius:"Port Louis",
Morocco:"Rabat",
Mozambique:"Maputo",
Namibia:"Windhoek",
Niger:"Niamey",
Nigeria:"Abuja",
Rwanda:"Kigali",
SaoTome:"Sao Tome",
Senegal:"Dakar",
Seychelles:"Victoria",
SierraLeone:"Freetown",
Somalia:"Mogadishu",
SouthAfrica:"Pretoria",
SouthSudan:"Juba",
Sudan:"Khartoum",
Tanzania:"Dodoma",
Togo:"Lome",
Tunisia:"Tunis",
Uganda:"Kampala",
Zambia:"Lusaka",
Zimbabwe:"Harare"
};

let currentCountry = null;
let correct = 0;
let total = 0;

fetch("africa.svg")
  .then(r => r.text())
  .then(svg => {
    mapContainer.innerHTML = svg;
    setupMap();
  });

function setupMap() {

  document.querySelectorAll("path").forEach(p => {

    if (capitals[p.id]) {

      p.classList.add("country");

      p.onclick = () => {
        document.querySelectorAll(".country")
          .forEach(c => c.classList.remove("active"));

        p.classList.add("active");

        currentCountry = p.id;
        question.innerText = "Capital of " + p.id + "?";
        feedback.innerText = "";
        answer.value = "";
      };

    }

  });
}

submitBtn.onclick = () => {

  if (!currentCountry) {
    alert("Click a country first");
    return;
  }

  const user = answer.value.trim().toLowerCase();
  const real = capitals[currentCountry].toLowerCase();

  total++;

  if (user === real) {
    correct++;
    feedback.innerText = "Correct!";
    feedback.style.color = "green";
  } else {
    feedback.innerText =
      "Correct answer: " + capitals[currentCountry];
    feedback.style.color = "red";
  }

  updateScore();
  clearSelection();
};

skipBtn.onclick = () => {
  if (!currentCountry) return;

  total++;
  feedback.innerText =
    "Skipped. Answer: " + capitals[currentCountry];
  feedback.style.color = "#555";

  updateScore();
  clearSelection();
};

resetBtn.onclick = () => {
  correct = 0;
  total = 0;
  updateScore();
  feedback.innerText = "";
};

function updateScore() {
  score.innerText = `Score: ${correct} / ${total}`;
}

function clearSelection() {
  currentCountry = null;
  document.querySelectorAll(".country")
    .forEach(c => c.classList.remove("active"));
}
