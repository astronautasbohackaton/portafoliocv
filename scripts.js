const portfolioData = {
  about: "Soy Marcelo Rubén Cerda Quipildor, profesional con experiencia en desarrollo de soluciones digitales, proyectos de tecnología y servicios de consultoría.",
  experience: [
    {
      title: "Desarrollo Web y soluciones TI",
      company: "Empresa / Proyecto 1",
      date: "2024 - Presente",
      description: "Implementación de sitios web, aplicaciones y sistemas internos con enfoque en usabilidad y rendimiento."
    },
    {
      title: "Consultoría tecnológica",
      company: "Empresa / Proyecto 2",
      date: "2022 - 2024",
      description: "Apoyo a equipos en la definición de soluciones técnicas, análisis de requerimientos y mejoras de procesos."
    },
    {
      title: "Soporte y gestión de proyectos",
      company: "Empresa / Proyecto 3",
      date: "2020 - 2022",
      description: "Coordinación de servicios, planificación de entregables y comunicación con clientes."
    }
  ],
  projects: [
    {
      name: "Proyecto de tienda online",
      type: "E-commerce",
      summary: "Desarrollo de carrito de compras, catálogos y pasarela de pagos." 
    },
    {
      name: "Portal institucional",
      type: "Sitio corporativo",
      summary: "Creación de presencia digital, contenido dinámico y acceso administrativo."
    },
    {
      name: "Servicio de automatización",
      type: "Consultoría",
      summary: "Optimización de procesos con herramientas digitales y mejoras de productividad."
    }
  ],
  skills: [
    { name: "HTML5", icon: "fab fa-html5" },
    { name: "CSS3", icon: "fab fa-css3-alt" },
    { name: "JavaScript", icon: "fab fa-js-square" },
    { name: "React / Vue", icon: "fab fa-react" },
    { name: "Diseño UX/UI", icon: "fas fa-palette" },
    { name: "Gestión de proyectos", icon: "fas fa-tasks" }
  ],
  chartData: {
    labels: ["E-commerce", "Sitios corporativos", "Consultoría", "Automatización"],
    values: [35, 25, 20, 20],
    colors: ["#0f766e", "#0284c7", "#f59e0b", "#9333ea"]
  }
};

function renderAbout() {
  document.getElementById('aboutText').textContent = portfolioData.about;
}

function renderExperience() {
  const container = document.getElementById('experienceList');
  container.innerHTML = portfolioData.experience.map(item => `
    <div class="experience-card">
      <h3>${item.title}</h3>
      <p><strong>${item.company}</strong> · ${item.date}</p>
      <p>${item.description}</p>
    </div>
  `).join('');
}

function renderProjects() {
  const container = document.getElementById('projectList');
  container.innerHTML = portfolioData.projects.map(project => `
    <div class="project-card">
      <h3>${project.name}</h3>
      <p><strong>${project.type}</strong></p>
      <p>${project.summary}</p>
    </div>
  `).join('');
}

function renderSkills() {
  const container = document.getElementById('skillList');
  container.innerHTML = portfolioData.skills.map(skill => `
    <div class="skill-chip"><i class="${skill.icon}"></i> ${skill.name}</div>
  `).join('');
}

function renderChart() {
  const ctx = document.getElementById('projectChart').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: portfolioData.chartData.labels,
      datasets: [{
        data: portfolioData.chartData.values,
        backgroundColor: portfolioData.chartData.colors,
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: context => `${context.label}: ${context.parsed}%` } }
      }
    }
  });

  const legend = document.getElementById('chartLegend');
  legend.innerHTML = portfolioData.chartData.labels.map((label, index) => `
    <div class="legend-item">
      <span class="legend-color" style="background:${portfolioData.chartData.colors[index]}"></span>
      <span>${label}</span>
    </div>
  `).join('');
}

function initPortfolio() {
  renderAbout();
  renderExperience();
  renderProjects();
  renderSkills();
  renderChart();
}

initPortfolio();

// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.classList.toggle('open');
});
