const API = "http://localhost:3000/api/dogs";

function fetchDogs() {
  console.log("FETCH DOGS");
  return fetch(API).then(r => r.json());
}

function createDog(dog) {
  console.log("CREATE DOG", dog);
  return fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dog)
  });
}

function adoptDog(id) {
  console.log("ADOPT DOG", id);
  return fetch(API + "/" + id, { method: "PUT" });
}
function getDogImage() {
  return fetch("https://dog.ceo/api/breeds/image/random")
    .then(res => res.json())
    .then(data => data.message)
    .catch(() => "https://via.placeholder.com/200?text=No+Image");
}