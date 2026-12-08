// берём города из json и на каждый рисуем карточку
fetch("./data/cities.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#cities-list").innerHTML = data
      .map(city => `
        <div class="card">
          <img src="${city.img}" alt="${city.title}">
          <h3>${city.title}</h3>
          <p>${city.description}</p>
          <p>Дней на поездку: ${city.days}</p>
          <p class="price">Бюджет от ${city.budget} ₽</p>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не получилось загрузить города:", error));
