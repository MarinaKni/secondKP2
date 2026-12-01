fetch("./data/program.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Ошибка HTTP: " + response.status);
    }
    return response.json();
  })
  .then(({ program, student, staff }) => {
    document.querySelector("#program-university").textContent = program.university;
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    document.querySelector("#programUrl").href = program.programUrl;

    const studentHtml = `
      <article class="person-card">
        <div>
          <img src="${student.photo}" alt="${student.alt}">
          <p class="person-role">${student.role}</p>
          <h3 class="person-name">${student.name}</h3>
          <p class="person-note">${student.note}</p>
        </div>
        <div class="person-links">
          <a href="mailto:${student.email}">${student.email}</a>
          <a href="${student.controlWork1Url}" target="_blank" rel="noopener noreferrer">
            Ссылка на контрольную работу 1
          </a>
          <a href="${student.controlWork2Url}" target="_blank" rel="noopener noreferrer">
            Ссылка на контрольную работу 2
          </a>
        </div>
      </article>
    `;

    const staffHtml = staff
      .map(
        (person) => `
          <article class="person-card">
            <div>
              <img src="${person.photo}" alt="${person.alt}">
              <p class="person-role">${person.role}</p>
              <h3 class="person-name">${person.name}</h3>
              <p class="person-note">${person.note}</p>
            </div>
            <div class="person-links">
              <a href="mailto:${person.email}">${person.email}</a>
              <a href="${person.siteUrl}" target="_blank" rel="noopener noreferrer">
                Ссылка на страницу
              </a>
            </div>
          </article>
        `
      )
      .join("");

    document.querySelector("#people-list").innerHTML = studentHtml + staffHtml;
  })
  .catch((error) => {
    console.error("Не удалось загрузить данные программы:", error);
    document.querySelector("#people-list").innerHTML =
      "<p>Не удалось загрузить данные из ./data/program.json. Откройте сайт через встроенный браузер PyCharm или GitHub Pages.</p>";
  });
