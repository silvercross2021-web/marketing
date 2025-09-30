// Mock data for Giga Campus
export const mockUsers = [
  {
    id: "user001",
    nom: "Brou",
    prenom: "Kablan",
    email: "kablan@email.com",
    passwordHash: "hashed_password_1",
    campus: "IIT",
    role: "Gigger",
    profile: {
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      bio: "Expert en développement Python et analyse de données. 3 ans d'expérience en programmation.",
      competences: ["Python", "Data Science", "Machine Learning", "Algorithmique"],
      note: 4.8,
      nbAvis: 25
    }
  },
  {
    id: "user002", 
    nom: "Konan",
    prenom: "Mahou",
    email: "mahou@email.com",
    passwordHash: "hashed_password_2",
    campus: "IIT",
    role: "Customer",
    profile: {
      photoUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      bio: "Étudiante en informatique, passionnée par l'IA.",
      competences: [],
      note: 0,
      nbAvis: 0
    }
  },
  {
    id: "admin001",
    nom: "Admin",
    prenom: "System",
    email: "admin@gigacampus.com",
    passwordHash: "admin_password",
    campus: "System",
    role: "Admin",
    profile: {
      photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      bio: "Administrateur système Giga Campus",
      competences: [],
      note: 0,
      nbAvis: 0
    }
  }
];

export const mockServices = [
  {
    serviceId: "serv001",
    giggerId: "user001",
    titre: "Tutorat en Algorithmique",
    description: "Cours particuliers en algorithmique et structures de données. Méthode pédagogique adaptée à votre niveau. Exemples concrets et exercices pratiques.",
    categorie: "Soutien Académique",
    prix: "10000",
    typePrix: "Par heure",
    devise: "CFA",
    tags: ["python", "algorithmique", "L3", "programmation"],
    photos: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop"
    ],
    statut: "Actif",
    dateCreation: "2025-01-10T10:00:00Z",
    avis: [
      { customerId: "user002", note: 5, commentaire: "Très clair et pédagogue !", date: "2025-01-15T14:30:00Z" }
    ]
  },
  {
    serviceId: "serv002",
    giggerId: "user001",
    titre: "Correction de Rapports",
    description: "Relecture et correction de vos rapports académiques. Vérification orthographique, grammaticale et structurelle. Amélioration du style rédactionnel.",
    categorie: "Rédaction",
    prix: "5000",
    typePrix: "Forfaitaire",
    devise: "CFA",
    tags: ["correction", "rédaction", "rapport", "orthographe"],
    photos: [
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop"
    ],
    statut: "Actif",
    dateCreation: "2025-01-08T15:20:00Z",
    avis: []
  },
  {
    serviceId: "serv003",
    giggerId: "user001", 
    titre: "Shooting Photo Professionnel",
    description: "Séances photo professionnelles pour vos profils LinkedIn, CV ou réseaux sociaux. Matériel professionnel et retouche incluse.",
    categorie: "Créatif",
    prix: "15000",
    typePrix: "Forfaitaire",
    devise: "CFA",
    tags: ["photographie", "professionnel", "portraits", "CV"],
    photos: [
      "https://images.unsplash.com/photo-1554048612-b6a482b224d1?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1521336575822-6da63fb45455?w=400&h=300&fit=crop"
    ],
    statut: "Actif", 
    dateCreation: "2025-01-05T09:15:00Z",
    avis: [
      { customerId: "user002", note: 5, commentaire: "Photos magnifiques, très professionnel !", date: "2025-01-12T16:45:00Z" }
    ]
  }
];

export const mockRequests = [
  {
    requestId: "req001",
    serviceId: "serv001",
    customerId: "user002",
    giggerId: "user001", 
    statut: "En cours",
    dateCreation: "2025-01-15T10:00:00Z",
    description: "Besoin d'aide pour préparer mon examen d'algorithmique. Niveau L3 informatique.",
    budget: "20000",
    messages: [
      { 
        senderId: "user002", 
        text: "Bonjour, j'aurais besoin d'aide pour préparer mon examen d'algorithmique de fin de semestre.",
        timestamp: "2025-01-15T10:05:00Z" 
      },
      {
        senderId: "user001",
        text: "Bonjour ! Je serais ravi de vous aider. Quels sont les chapitres que vous souhaitez revoir en priorité ?",
        timestamp: "2025-01-15T10:30:00Z"
      }
    ]
  }
];

export const mockCategories = [
  { id: "soutien", nom: "Soutien Académique", icon: "BookOpen" },
  { id: "redaction", nom: "Rédaction", icon: "PenTool" },
  { id: "creatif", nom: "Créatif", icon: "Palette" },
  { id: "tech", nom: "Technique", icon: "Code" },
  { id: "langues", nom: "Langues", icon: "Globe" },
  { id: "services", nom: "Services Divers", icon: "Briefcase" }
];

export const themes = {
  automne: {
    name: "Automne",
    primary: "#C0392B",
    secondary: "#FDF6E3", 
    accent: "#D35400",
    text: "#2C3E50",
    background: "#FFFFFF",
    card: "#FEFEFE"
  },
  nuit: {
    name: "Nuit Studieuse",
    primary: "#1A202C",
    secondary: "#2D3748",
    accent: "#34D399", 
    text: "#E2E8F0",
    background: "#0F1419",
    card: "#1A202C"
  },
  minimaliste: {
    name: "Campus Minimaliste",
    primary: "#FFFFFF",
    secondary: "#F7FAFC",
    accent: "#8B5CF6",
    text: "#111827", 
    background: "#FAFBFC",
    card: "#FFFFFF"
  }
};