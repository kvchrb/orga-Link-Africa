// Système de stockage local pour connecter le formulaire à la boîte de réception
class MessageStore {
  constructor() {
    this.storageKey = 'linkafrica_messages';
    this.listeners = [];
  }

  // Récupérer tous les messages
  getMessages() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Erreur lors de la lecture des messages:', error);
      return [];
    }
  }

  // Ajouter un nouveau message
  addMessage(messageData) {
    try {
      const messages = this.getMessages();
      const newMessage = {
        id: Date.now(), // ID unique basé sur le timestamp
        name: messageData.name,
        email: messageData.email,
        phone: messageData.phone || null,
        company: messageData.company || 'Non spécifié',
        subject: messageData.subject || 'Nouveau message depuis le site web',
        message: messageData.message,
        date: new Date().toISOString(),
        isRead: false,
        isStarred: false,
        isArchived: false,
        source: messageData.source || 'Site web - Formulaire contact'
      };

      messages.unshift(newMessage); // Ajouter en début de liste
      localStorage.setItem(this.storageKey, JSON.stringify(messages));
      
      // Notifier tous les listeners
      this.notifyListeners();
      
      return newMessage;
    } catch (error) {
      console.error('Erreur lors de l\'ajout du message:', error);
      throw error;
    }
  }

  // Mettre à jour un message
  updateMessage(messageId, updates) {
    try {
      const messages = this.getMessages();
      const messageIndex = messages.findIndex(msg => msg.id === messageId);
      
      if (messageIndex !== -1) {
        messages[messageIndex] = { ...messages[messageIndex], ...updates };
        localStorage.setItem(this.storageKey, JSON.stringify(messages));
        this.notifyListeners();
        return messages[messageIndex];
      }
      
      return null;
    } catch (error) {
      console.error('Erreur lors de la mise à jour du message:', error);
      throw error;
    }
  }

  // Supprimer un message
  deleteMessage(messageId) {
    try {
      const messages = this.getMessages();
      const filteredMessages = messages.filter(msg => msg.id !== messageId);
      localStorage.setItem(this.storageKey, JSON.stringify(filteredMessages));
      this.notifyListeners();
      return true;
    } catch (error) {
      console.error('Erreur lors de la suppression du message:', error);
      throw error;
    }
  }

  // Ajouter un listener pour les changements
  addListener(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  // Notifier tous les listeners
  notifyListeners() {
    const messages = this.getMessages();
    this.listeners.forEach(callback => {
      try {
        callback(messages);
      } catch (error) {
        console.error('Erreur dans le listener:', error);
      }
    });
  }

  // Vider tous les messages (pour les tests)
  // clearAll() {
  //   localStorage.removeItem(this.storageKey);
  //   this.notifyListeners();
  // }
}

// Instance singleton
const messageStore = new MessageStore();

export default messageStore;
