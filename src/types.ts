// Définition de la structure de données du message
export type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot'; // 'user' pour la bulle droite, 'bot' pour la gauche
  timestamp: number;
};