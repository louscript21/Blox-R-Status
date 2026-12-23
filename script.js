document.addEventListener("DOMContentLoaded", async () => {
  const API_URL = "https://vps.bloxrbx.fr/status";
  //const data = await fetch(API_URL).then((res) => res.json());

  const services = [
    {
      name: "Site web",
      description: "www.bloxrbx.fr",
      status: "maintenance",
    },
    {
      name: "Authentification",
      description: "Connexion et gestion des comptes",
      status: "maintenance",
    },
    {
      name: "Base de données",
      description: "Base de données",
      status: "maintenance",
    },
    {
      name: "Offres partenaires",
      description: "Murs d'offres",
      status: "maintenance",
    },
    {
      name: "Gestion du solde",
      description: "Gestion du solde de R$",
      status: "maintenance",
    },
  ];

  const News = [
    {
      title: "Maintenance",
      description:
        "Nous procéderons à une maintenance sur nos services du 21 au 23 décembre. Le site web sera entièrement indisponible. Nous nous excusons pour tout inconvénient et vous remercions pour votre patience. Cette page sera également indisponible pendant cette période de maintenance. De nouvelles informations seront publiées ici une fois la maintenance terminée.",
      date: "2026-12-09",
    },
  ];

  const statusConfig = {
    operational: {
      label: "Opérationnel",
      global: "Tous les systèmes sont opérationnels.",
    },
    degraded: {
      label: "Perturbations",
      global: "Certains services rencontrent des perturbations.",
    },
    outage: {
      label: "Interruption",
      global: "Certains services sont indisponibles.",
    },
    maintenance: {
      label: "Maintenance",
      global: "Une maintenance est en cours.",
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
