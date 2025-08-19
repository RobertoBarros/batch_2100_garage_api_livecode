const garage = 'biruleibe'
const baseUrl = `https://garage.api.lewagon.com/${garage}/cars`

const carsList = document.querySelector('.cars-list')

const carForm = document.querySelector('.car-form')

carForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const body = JSON.stringify(Object.fromEntries(new FormData(carForm)))

  fetch(baseUrl, {
    method: 'POST',
    headers: {"Content-Type": "application/json"},
    body: body
  })
    .then(response => response.json())
    .then((data) => {
      console.log(data);
      loadCars();
    })



})

const bindRemove = () => {
  const removeBtns = document.querySelectorAll('.remove')
  removeBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const id = btn.dataset.id

      const removeUrl = `https://garage.api.lewagon.com/cars/${id}`
      fetch(removeUrl, { method: 'DELETE' })
        .then(response => response.json())
        .then((data) => {
          console.log(data)
          loadCars()
        })
    })
  })
}

const carHtml = (car) => {
  return `
        <div class="car">
          <div class="car-image">
            <img src="https://placehold.co/280x280?text=${car.brand} ${car.model}" />
          </div>
          <div class="car-info">
            <h4>${car.brand} ${car.model}</h4>
            <p><strong>Owner:</strong> ${car.owner}</p>
            <p><strong>Plate:</strong> ${car.plate}</p>
            <button class='btn btn-danger remove' data-id='${car.id}'>Remove</button>
          </div>
        </div>
      `
}

const loadCars = () => {
  fetch(baseUrl)
  .then(response => response.json())
  .then((data) => {
    carsList.innerHTML = ""
    data.forEach((car) => {
      carsList.insertAdjacentHTML("beforeend", carHtml(car))
    })
    bindRemove()
  })
}

loadCars()
