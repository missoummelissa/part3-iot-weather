function formatDate(dateString) {
  const d = new Date(dateString);
  return d.toLocaleString();
}

async function loadCurrent() {
  try {
    const res = await fetch("/api/readings/current");
    const data = await res.json();
    if (data) {
      document.getElementById("current-temp").textContent = data.temperature;
      document.getElementById("current-hum").textContent = data.humidity;
      document.getElementById("current-time").textContent = formatDate(data.timestamp);
    }
  } catch (err) {
    console.error("Erreur current:", err);
  }
}

async function loadLast24() {
  try {
    const res = await fetch("/api/readings/last24");
    const readings = await res.json();
    const tbody = document.getElementById("readings-body");
    tbody.innerHTML = "";
    readings.forEach(r => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${formatDate(r.timestamp)}</td>
        <td>${r.temperature} °C</td>
        <td>${r.humidity} %</td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error("Erreur last24:", err);
  }
}

function refreshUI() {
  loadCurrent();
  loadLast24();
}

document.getElementById("fetch-btn").addEventListener("click", async () => {
  const btn = document.getElementById("fetch-btn");
  btn.textContent = "Chargement...";
  btn.disabled = true;
  try {
    await fetch("/api/readings/fetch-now", { method: "POST" });
    refreshUI();
  } catch (err) {
    alert("Erreur lors de la récupération");
  } finally {
    btn.textContent = "Fetch Now";
    btn.disabled = false;
  }
});

refreshUI();
setInterval(refreshUI, 60000);