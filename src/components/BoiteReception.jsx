import React, { useState, useEffect } from 'react'
import { Mail, Search, Filter, Archive, Trash2, Reply, Star, Clock, User, Phone, MapPin } from 'lucide-react'
import messageStore from '../utils/messageStore'

const BoiteReception = () => {
  const [messages, setMessages] = useState([])
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all') // all, unread, read, archived
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Charger les messages depuis le store local
    const loadMessages = () => {
      setLoading(true)
      const storedMessages = messageStore.getMessages()
      setMessages(storedMessages)
      setLoading(false)
    }

    loadMessages()

    // S'abonner aux changements du store
    const unsubscribe = messageStore.addListener((updatedMessages) => {
      setMessages(updatedMessages)
    })

    return unsubscribe
  }, [])

  const markAsRead = (messageId) => {
    messageStore.updateMessage(messageId, { isRead: true })
  }

  const toggleStar = (messageId) => {
    const message = messages.find(msg => msg.id === messageId)
    if (message) {
      messageStore.updateMessage(messageId, { isStarred: !message.isStarred })
    }
  }

  const archiveMessage = (messageId) => {
    messageStore.updateMessage(messageId, { isArchived: true })
    setSelectedMessage(null)
  }

  const deleteMessage = (messageId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce message ?')) return
    
    messageStore.deleteMessage(messageId)
    setSelectedMessage(null)
  }

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (message.company && message.company.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesFilter = filterStatus === 'all' ||
                         (filterStatus === 'unread' && !message.isRead) ||
                         (filterStatus === 'read' && message.isRead) ||
                         (filterStatus === 'archived' && message.isArchived)
    
    return matchesSearch && matchesFilter && !message.isArchived
  })

  const MessageList = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Header de la liste */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Messages reçus</h2>
          <div className="flex items-center space-x-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">Tous</option>
              <option value="unread">Non lus</option>
              <option value="read">Lus</option>
              <option value="archived">Archivés</option>
            </select>
          </div>
        </div>
        
        {/* Barre de recherche */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Rechercher dans les messages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Liste des messages */}
      <div className="max-h-96 overflow-y-auto">
        {filteredMessages.length > 0 ? (
          filteredMessages
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map(message => (
              <div
                key={message.id}
                onClick={() => {
                  setSelectedMessage(message)
                  if (!message.isRead) markAsRead(message.id)
                }}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedMessage?.id === message.id ? 'bg-green-50 border-green-200' : ''
                } ${!message.isRead ? 'bg-blue-50' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-1">
                      <h3 className={`font-medium ${!message.isRead ? 'font-bold text-gray-900' : 'text-gray-800'}`}>
                        {message.name}
                      </h3>
                      {message.isStarred && (
                        <Star className="w-4 h-4 text-yellow-500 ml-2 fill-current" />
                      )}
                      {!message.isRead && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full ml-2"></div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{message.company || 'Non spécifié'}</p>
                    <p className={`text-sm ${!message.isRead ? 'font-medium text-gray-900' : 'text-gray-700'} mb-1`}>
                      {message.subject}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(message.date).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleStar(message.id)
                    }}
                    className="p-1 text-gray-400 hover:text-yellow-500 transition-colors"
                  >
                    <Star className={`w-4 h-4 ${message.isStarred ? 'text-yellow-500 fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            ))
        ) : (
          <div className="p-8 text-center">
            <Mail className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              {messages.length === 0 
                ? "Aucun message reçu pour le moment" 
                : "Aucun message trouvé avec ces critères"
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )

  const MessageDetail = ({ message }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      {/* Header du message */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">{message.subject}</h2>
          <div className="flex items-center text-sm text-gray-600 mb-4">
            <User className="w-4 h-4 mr-1" />
            <span className="font-medium">{message.name}</span>
            <span className="mx-2">•</span>
            <span>{message.company || 'Non spécifié'}</span>
            <span className="mx-2">•</span>
            <Clock className="w-4 h-4 mr-1" />
            <span>
              {new Date(message.date).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => toggleStar(message.id)}
            className={`p-2 rounded-lg transition-colors ${
              message.isStarred 
                ? 'text-yellow-500 bg-yellow-50 hover:bg-yellow-100' 
                : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
            }`}
          >
            <Star className={`w-5 h-5 ${message.isStarred ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={() => archiveMessage(message.id)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Archive className="w-5 h-5" />
          </button>
          <button
            onClick={() => deleteMessage(message.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Informations de contact */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Informations de contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center">
            <Mail className="w-4 h-4 text-gray-500 mr-2" />
            <a href={`mailto:${message.email}`} className="text-blue-600 hover:underline">
              {message.email}
            </a>
          </div>
          {message.phone && (
            <div className="flex items-center">
              <Phone className="w-4 h-4 text-gray-500 mr-2" />
              <a href={`tel:${message.phone}`} className="text-blue-600 hover:underline">
                {message.phone}
              </a>
            </div>
          )}
          <div className="flex items-center">
            <MapPin className="w-4 h-4 text-gray-500 mr-2" />
            <span className="text-gray-700">{message.source}</span>
          </div>
        </div>
      </div>

      {/* Contenu du message */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Message</h3>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
            {message.message}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        <button
          onClick={() => window.location.href = `mailto:${message.email}?subject=Re: ${message.subject}`}
          className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg font-medium hover:from-green-600 hover:to-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 flex items-center justify-center"
        >
          <Reply className="w-4 h-4 mr-2" />
          Répondre par email
        </button>
        {message.phone && (
          <button
            onClick={() => window.location.href = `tel:${message.phone}`}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
          >
            <Phone className="w-4 h-4 mr-2" />
            Appeler
          </button>
        )}
      </div>
    </div>
  )

  const unreadCount = messages.filter(msg => !msg.isRead && !msg.isArchived).length
  const totalCount = messages.filter(msg => !msg.isArchived).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-lg mr-4">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Boîte de Réception</h1>
              <p className="text-gray-600">Messages du formulaire de contact</p>
            </div>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg mr-3">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{unreadCount}</p>
                  <p className="text-sm text-gray-600">Messages non lus</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg mr-3">
                  <Archive className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{totalCount}</p>
                  <p className="text-sm text-gray-600">Total messages</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg mr-3">
                  <Star className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">
                    {messages.filter(msg => msg.isStarred && !msg.isArchived).length}
                  </p>
                  <p className="text-sm text-gray-600">Messages favoris</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interface principale */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Liste des messages */}
          <div>
            <MessageList />
          </div>

          {/* Détail du message */}
          <div>
            {selectedMessage ? (
              <MessageDetail message={selectedMessage} />
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">Sélectionnez un message</h3>
                <p className="text-gray-500">
                  {messages.length === 0 
                    ? "Aucun message reçu. Les nouveaux messages du formulaire de contact apparaîtront ici automatiquement."
                    : "Cliquez sur un message dans la liste pour le voir en détail"
                  }
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-green-800 mb-2">✓ Connexion active</h3>
          <ul className="text-sm text-green-700 space-y-1">
            <li>• Le formulaire de contact est maintenant connecté à cette boîte de réception</li>
            <li>• Les nouveaux messages apparaissent automatiquement en temps réel</li>
            <li>• Utilisez les boutons d'action pour répondre rapidement aux clients</li>
            <li>• Archivez les messages traités pour garder une boîte de réception organisée</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default BoiteReception
