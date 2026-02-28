export default function cities(){
const cities = [
    'Zurich','Moscow','Tallinn','Basel','Zermatt','Lausanne', "Munich", "Duisburg",
    "Saint Petersburg", "Geneva ", "Bern", "Sochi", "Lucerne", "St. Gallen", "Winterthur"
];

function setupAutocomplete(input, station) {
 

  function showStation(filteredCities) {
    station.innerHTML = "";
    filteredCities.forEach(city => {
      const div = document.createElement("div");
      div.textContent = city;
      div.classList.add("station-item");
      div.addEventListener("click", () => {
        input.value = city;
        station.style.display = "none";
      });
      station.appendChild(div);
    });
    station.style.display = filteredCities.length ? "block" : "none";
  }

  input.addEventListener("click", (e) => {
    e.stopPropagation(); 
    showStation(cities);
  });

  input.addEventListener("input", (e) => {
    e.stopPropagation();
    const value = input.value.toLowerCase();
    const filtered = cities.filter(city => city.toLowerCase().startsWith(value));
    showStation(filtered);
  });

  document.addEventListener("click", () => {
    station.style.display = "none";
  });
}
document.addEventListener("DOMContentLoaded", () => {
    setupAutocomplete(
        document.getElementById("city"),
        document.getElementById("station")
    );
    setupAutocomplete(
        document.getElementById("wherecity"),
        document.getElementById("station-where")
    );
});

}