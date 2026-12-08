fetch("./data/program.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#program-title").textContent = data.program.title;
    document.querySelector("#program-description").textContent = data.program.description;
    document.querySelector("#program-link").href = data.program.url;

    // две ссылки на кр, поэтому карточку собираем отдельно
    const studentCard = `
      <div class="card person">
        <img src="${data.student.photo}" alt="${data.student.name}">
        <p class="role">Студентка</p>
        <h3>${data.student.name}</h3>
        <a href="mailto:${data.student.email}">${data.student.email}</a>
        <a href="${data.student.kr1}" target="_blank">Контрольная 1</a>
        <a href="${data.student.kr2}" target="_blank">Контрольная 2</a>
      </div>
    `;

    const peopleCards = data.people
      .map(person => `
        <div class="card person">
          <img src="${person.photo}" alt="${person.name}">
          <p class="role">${person.role}</p>
          <h3>${person.name}</h3>
          <a href="mailto:${person.email}">${person.email}</a>
          <a href="${person.page}" target="_blank">Страница на сайте НИУ ВШЭ</a>
        </div>
      `)
      .join("");

    document.querySelector("#people-list").innerHTML = studentCard + peopleCards;
  })
  .catch(error => console.error("Не получилось загрузить программу:", error));
