new Chart(document.querySelector("#graph-inscriptions"), {
    type: "line",
    data: {
      labels: ["Sept.", "Oct.", "Nov.", "Déc."],
      datasets: [{
        label: "Inscriptions",
        data: [32, 45, 28, 19],
        borderColor: "#4f46e5",
        backgroundColor: "rgba(79, 70, 229, 0.15)",
        fill: true,
        tension: 0.3
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
  
  // Anneau : répartition par filière
  new Chart(document.querySelector("#graph-filieres"), {
    type: "doughnut",
    data: {
      labels: ["Réseaux", "Développement", "Data", "Cybersécurité"],
      datasets: [{
        data: [40, 35, 25, 24],
        backgroundColor: ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b"]
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });