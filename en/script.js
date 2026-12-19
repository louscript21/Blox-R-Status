document.addEventListener("DOMContentLoaded", async () => {
  const API_URL = "https://vps.bloxrbx.fr/status";
  //const data = await fetch(API_URL).then((res) => res.json());

  const services = [
    {
      name: "Website",
      description: "www.bloxrbx.fr",
      status: "operational",
    },
    {
      name: "Authentification",
      description: "Connexion and account management",
      status: "operational",
    },
    {
      name: "Database",
      description: "Database",
      status: "operational",
    },
    {
      name: "partners offers",
      description: "Offers walls",
      status: "operational",
    },
    {
      name: "Solde gestion",
      description: "R$ balance management",
      status: "operational",
    },
  ];

  const News = [
    {
      title: "Maintenance",
      description:
        "We will be performing maintenance on our services from the 21th to the 23rd of December. The website will be fully unavailable. We apologize for any inconvenience and appreciate your patience. This page will also be unavailable during this maintenance period. New information will be posted here once the maintenance is complete.",
      date: "2026-12-09",
    },
  ];

  const statusConfig = {
    operational: {
      label: "Operational",
      global: "All systems are operational.",
    },
    degraded: {
      label: "Degraded",
      global: "Some services are experiencing issues.",
    },
    outage: {
      label: "Outage",
      global: "Some services are unavailable.",
    },
    maintenance: {
      label: "Maintenance",
      global: "A maintenance is in progress.",
    },
  };

  function renderNews() {
    const container = document.getElementById("news_list");
    container.innerHTML = News.map(
      (news) => `
      <div class="news-item">
        <h3>${news.title}</h3>
        <p>${news.description}</p>
        <small>${news.date}</small>
      </div>
    `,
    ).join("");
  }

  function renderServices() {
    const container = document.getElementById("services_list");

    container.innerHTML = services
      .map((service) => {
        const config = statusConfig[service.status] || statusConfig.outage;

        return `
      <div class="service">
        <div class="service-info">
          <strong>${service.name}</strong>
          <span>${service.description}</span>
        </div>

        <div class="status-badge ${service.status}">
          <span class="status-dot"></span>
          ${config.label}
        </div>
      </div>
    `;
      })
      .join("");

    document.getElementById("service_count").textContent =
      `${services.length} SERVICES`;
  }

  function updateGlobalStatus() {
    const statuses = services.map((s) => s.status);

    let globalStatus = "operational";

    if (statuses.includes("outage")) {
      globalStatus = "outage";
    } else if (statuses.includes("degraded")) {
      globalStatus = "degraded";
    } else if (statuses.includes("maintenance")) {
      globalStatus = "maintenance";
    }

    const config = statusConfig[globalStatus];

    const statusElement = document.getElementById("site_status");
    const descriptionElement = document.getElementById("site_description");
    const icon = document.getElementById("overview_icon");
    const indicator = document.getElementById("overview_indicator");

    statusElement.textContent = config.label;
    descriptionElement.textContent = config.global;

    const colors = {
      operational: "#36c98b",
      degraded: "#e9a23b",
      outage: "#ef6262",
      maintenance: "#7da9ff",
    };

    icon.textContent = globalStatus === "operational" ? "✓" : "!";
    icon.style.color = colors[globalStatus];
    icon.style.background = `${colors[globalStatus]}18`;

    indicator.style.background = colors[globalStatus];
    indicator.style.boxShadow = `0 0 12px ${colors[globalStatus]}66`;
  }

  const langBtn = document.getElementById("lang_btn");
  langBtn.addEventListener("click", () => {
    const dropdown = langBtn.querySelector(".lang-dropdown");
    dropdown.style.display =
      dropdown.style.display === "flex" ? "none" : "flex";
  });

  renderServices();
  updateGlobalStatus();
  renderNews();
});
