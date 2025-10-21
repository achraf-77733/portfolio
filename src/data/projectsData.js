export const projectsData = [
  {
    id: 1,
    title: "mise en oeuvre d'une architecture DevOps pour le deploiement automatise et la supervision d'une application web dans le cloud Azure",
    description: "Mise en œuvre complète d'une architecture DevOps moderne pour une application web.L'application a été conteneurisée avec Docker et déployée sur Kubernetes, à la fois en local et sur Azure Kubernetes Service (AKS).L'infrastructure est créée automatiquement avec Terraform, tandis qu'un pipeline CI/CD GitHub Actions gère le build, les tests et le déploiement continu.Le monitoring est assuré par Prometheus, Grafana et Azure Monitor, garantissant la fiabilité et la performance du système.",
    technologies: ["JEE", "Docker", "Kubernetes", "Terraform","Azure" ,"GitHub Actions", "Prometheus", "Grafana", "Azure Monitor"],
    image: "/images/project1.jpg",
    github: "https://github.com/username/stock-app",
    demo: "https://stock-app.vercel.app",
    featured: true
  },
  {
    id: 2,
    title: "Déploiement et supervision d'une infrastructure Cloud sur Azure",
    description: "Déploiement d'une infrastructure complète dans Microsoft Azure, incluant la création d'un Virtual Network (VNet), de sous-réseaux sécurisés et de Network Security Groups (NSG).Installation d'une application et de sa base de données sur des machines virtuelles Azure.Mise en place de la surveillance des métriques et logs via Azure Monitor et configuration d’alertes automatisées pour assurer la disponibilité et la sécurité..",
    technologies: ["Azure", "Azure VM", "Azure Vnet", "Azure NSG", "Azure Monitor"],
    image: "/images/project2.jpg",
    github: "https://github.com/username/portfolio",
    demo: "https://portfolio-demo.vercel.app",
    featured: true
  },
  {
    id: 3,
    title: "Déploiement d'une application web sur Azure App Service avec CI/CD",
    description: " Déploiement d'une application web sur Azure App Service à l'aide d'un pipeline CI/CD GitHub Actions automatisant la compilation, les tests et la mise en production.L'application est connectée à une base de données MySQL hébergée sur Azure Database for MySQL, garantissant la persistance des données dans un environnement managé.",
    technologies: ["Azure App Service", "GitHub Actions", "Azure Database for MySQL"],
    image: "/images/project3.jpg",
    github: "https://github.com/username/ecommerce-api",
    demo: "https://ecommerce-api.herokuapp.com",
    featured: false
  },
  {
    id: 4,
    title: "Application web de gestion d'un cabinet médical",
    description: "Conception et développement d'une application web de gestion d'un cabinet médical, suivant le design pattern MVC.L'application permet aux patients de prendre des rendez-vous en ligne, à l'assistant médical de gérer les rendez-vous et les consultations, et au médecin d'ajouter les actes médicaux relatifs aux patients.La partie backend est réalisée en Java EE (JSP/Servlets), tandis que la base de données MySQL gère les informations sur les patients, rendez-vous et consultations.Le frontend a été conçu en HTML, CSS et JavaScript pour offrir une interface claire et fluide.",
    technologies: ["Java EE", "JSP/Servlets", "MVC", "Material-UI"],
    image: "/images/project4.jpg",
    github: "https://github.com/username/analytics-dashboard",
    demo: "https://analytics-dashboard.netlify.app",
    featured: false
  },
  {
    id: 5,
    title: "Application Mobile React Native",
    description: "Application mobile cross-platform pour la gestion de tâches avec synchronisation en temps réel.",
    technologies: ["React Native", "Firebase", "Redux", "Expo"],
    image: "/images/project5.jpg",
    github: "https://github.com/username/task-manager-app",
    demo: "https://expo.dev/@username/task-manager",
    featured: false
  },
  {
    id: 6,
    title: "Système de Chat en Temps Réel",
    description: "Application de messagerie instantanée avec WebSockets, rooms privées et notifications push.",
    technologies: ["Socket.io", "React", "Node.js", "Redis", "PostgreSQL"],
    image: "/images/project6.jpg",
    github: "https://github.com/username/realtime-chat",
    demo: "https://realtime-chat.herokuapp.com",
    featured: false
  }
];
