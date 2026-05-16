const list = document.getElementById("list");

function loadDogs() {
  fetchDogs().then(dogs => {
    list.innerHTML = "";

    dogs.forEach(d => {
     getDogImage().then(img => {
  list.innerHTML += `
    <div class="dog-card">
      <img src="${img}" alt="Dog">
      <h3>${d.name}</h3>
      <p>${d.gender} • ${d.age} yrs</p>
      ${d.adopted == 1
        ? "<span class='adopted'>Adopted</span>"
        : `<button onclick="adopt(${d.id})">Adopt</button>`}
    </div>
  `;
});
    });
  });
}
function addDog() {
  createDog({
    name: document.getElementById("name").value,
    gender: document.getElementById("gender").value,
    age: document.getElementById("age").value
  }).then(loadDogs);
}

function adopt(id) {
  adoptDog(id).then(loadDogs);
}

loadDogs();