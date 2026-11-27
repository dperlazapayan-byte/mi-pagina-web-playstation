// Cinco eventos diferentes de JavaScript para hacer interactivo el horario.
document.addEventListener("DOMContentLoaded", () => {
  const message = document.getElementById("message");
  const table = document.getElementById("weekTable");
  const filter = document.getElementById("categoryFilter");

  // EVENTO 1: click — resalta el día seleccionado en el encabezado.
  table.querySelectorAll("thead th:not(:first-child)").forEach((day) => {
    day.addEventListener("click", () => {
      table.querySelectorAll("thead th").forEach(th => th.classList.remove("day-active"));
      day.classList.add("day-active");
      message.textContent = "Día seleccionado: " + day.textContent + ". ¡Organiza tus actividades!";
    });
  });

  // EVENTO 2: mouseover — muestra información al pasar sobre una actividad.
  table.querySelectorAll(".activity").forEach((cell) => {
    cell.addEventListener("mouseover", () => {
      const activity = cell.querySelector("strong");
      if (activity) message.textContent = "Actividad: " + activity.textContent + ". ¡Pasa el cursor para explorar tu horario!";
    });
  });

  // EVENTO 3: dblclick — doble clic para marcar o desmarcar una actividad.
  table.querySelectorAll(".activity").forEach((cell) => {
    cell.addEventListener("dblclick", () => {
      cell.classList.toggle("done");
      const activity = cell.querySelector("strong");
      message.textContent = cell.classList.contains("done")
        ? "¡Excelente! Marcaste como realizada: " + (activity ? activity.textContent : "actividad")
        : "Actividad pendiente nuevamente: " + (activity ? activity.textContent : "actividad");
    });
  });

  // EVENTO 4: change — filtra las actividades según su categoría.
  filter.addEventListener("change", () => {
    const selected = filter.value;
    table.querySelectorAll(".activity").forEach(cell => {
      cell.classList.toggle("filtered-out", selected !== "all" && cell.dataset.category !== selected);
    });
    message.textContent = selected === "all" ? "Se muestran todas las actividades." : "Filtro aplicado: " + filter.options[filter.selectedIndex].text + ".";
  });

  // EVENTO 5: keydown — tecla H muestra nuevamente todo el horario.
  document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "h") {
      filter.value = "all";
      filter.dispatchEvent(new Event("change"));
      message.textContent = "Atajo H: se restauró el horario completo.";
    }
  });
});