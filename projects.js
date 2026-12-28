// Modifie ce fichier pour ajouter tes projets. Les images sont dans le dossier assets/.
const SITE = {
  email: "", // Ajoute ton adresse si tu souhaites afficher un lien de contact.
  about: "Erik Sosyan — espace de présentation de projets d’architecture, de dessins et de recherches graphiques.",
  mentions: "Ce site présente une sélection de projets d’architecture. Les visuels de démonstration sont des illustrations originales de la maquette. Complète cette page avec les informations adaptées à ton site avant publication.",
  projects: [
    { id: "pavillon", title: "Pavillon", type: "Étude architecturale", description: "Étude de volume et de structure. Projet de démonstration à remplacer par ton travail.", images: [
      { src: "assets/pavillon.svg", label: "Axonométrie", shape: "round" },
      { src: "assets/coupe.svg", label: "Élévation", shape: "square" },
      { src: "assets/plan.svg", label: "Plan", shape: "circle" }
    ] },
    { id: "paysage", title: "Paysage habité", type: "Étude de site", description: "Recherche sur l’implantation et le paysage. Projet de démonstration.", images: [
      { src: "assets/site.svg", label: "Plan de site", shape: "circle" },
      { src: "assets/ensemble.svg", label: "Axonométrie", shape: "square" },
      { src: "assets/plan.svg", label: "Plan", shape: "round" }
    ] },
    { id: "ensemble", title: "Ensemble", type: "Étude de composition", description: "Composition de volumes et relations entre les espaces. Projet de démonstration.", images: [
      { src: "assets/ensemble.svg", label: "Axonométrie", shape: "square" },
      { src: "assets/plan.svg", label: "Plan", shape: "round" },
      { src: "assets/coupe.svg", label: "Élévation", shape: "circle" }
    ] },
    { id: "dessins", title: "Dessins", type: "Recherche graphique", description: "Sélection de dessins techniques et de recherches graphiques. Exemple à personnaliser.", images: [
      { src: "assets/plan.svg", label: "Plan", shape: "round" },
      { src: "assets/site.svg", label: "Plan de site", shape: "square" },
      { src: "assets/pavillon.svg", label: "Axonométrie", shape: "circle" }
    ] }
  ]
};
