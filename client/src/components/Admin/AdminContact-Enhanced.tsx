import { useEffect, useState } from 'react';
import { contactService, visitsService, contactMessagesService } from '@/lib/supabase-services';
import { Button } from '@/components/ui/button';
import { Eye, Mail, Trash2, RefreshCw } from 'lucide-react';
import type { ContactInfo } from '@/lib/supabase';

export default function AdminContact() {
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [visitStats, setVisitStats] = useState({ total: 0, daily: 0 });
  const [messages, setMessages] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'config' | 'stats' | 'messages'>('config');

  const [formData, setFormData] = useState({
    email: '',
    linkedin_link: '',
    github_link: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch contact info
        const contactData = await contactService.getContactInfo();
        if (contactData) {
          setContact(contactData);
          setFormData({
            email: contactData.email,
            linkedin_link: contactData.linkedin_link || '',
            github_link: contactData.github_link || '',
          });
        }

        // Fetch visit stats
        const stats = await visitsService.getVisitStats();
        setVisitStats(stats);

        // Fetch messages
        const msgs = await contactMessagesService.getMessages();
        setMessages(msgs);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSave = async () => {
    if (!formData.email.trim()) {
      alert('Veuillez entrer une adresse email');
      return;
    }
    setSaving(true);
    try {
      await contactService.updateContactInfo(formData);
      alert('Informations de contact mises à jour avec succès !');
    } catch (error) {
      console.error('Error saving contact:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const stats = await visitsService.getVisitStats();
      setVisitStats(stats);

      const msgs = await contactMessagesService.getMessages();
      setMessages(msgs);
    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Chargement...</div>;
  }

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Gestion du Contact & Statistiques</h2>
        <Button
          variant="outline"
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          Actualiser
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        <button
          onClick={() => setActiveTab('config')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === 'config'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Configuration
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'stats'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          <Eye className="h-4 w-4" />
          Statistiques
        </button>
        <button
          onClick={() => setActiveTab('messages')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'messages'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          <Mail className="h-4 w-4" />
          Messages ({messages.length})
        </button>
      </div>

      {/* Configuration Tab */}
      {activeTab === 'config' && (
        <div className="space-y-4 p-6 bg-muted/30 rounded-lg border border-border">
          <h3 className="font-semibold text-lg">Informations de Contact</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="contact@example.com"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Cet email sera utilisé pour recevoir les messages de contact
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Lien LinkedIn</label>
              <input
                type="url"
                value={formData.linkedin_link}
                onChange={(e) => setFormData({ ...formData, linkedin_link: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://linkedin.com/in/..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Lien GitHub</label>
              <input
                type="url"
                value={formData.github_link}
                onChange={(e) => setFormData({ ...formData, github_link: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://github.com/..."
              />
            </div>
          </div>

          <Button onClick={handleSave} disabled={saving} className="w-full">
            {saving ? 'Sauvegarde en cours...' : 'Sauvegarder'}
          </Button>
        </div>
      )}

      {/* Statistics Tab */}
      {activeTab === 'stats' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Visites Totales</h3>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">{visitStats.total}</p>
            <p className="text-xs text-muted-foreground mt-2">Depuis le début</p>
          </div>

          <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200 dark:border-green-800">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Visites Aujourd'hui</h3>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">{visitStats.daily}</p>
            <p className="text-xs text-muted-foreground mt-2">
              {new Date().toLocaleDateString('fr-FR', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      )}

      {/* Messages Tab */}
      {activeTab === 'messages' && (
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Aucun message pour le moment</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className="p-4 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold">{msg.name}</h4>
                    <p className="text-sm text-muted-foreground">{msg.email}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(msg.created_at).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>

                {msg.subject && (
                  <p className="text-sm font-medium mb-2">Sujet: {msg.subject}</p>
                )}

                <p className="text-sm text-foreground whitespace-pre-wrap">{msg.message}</p>

                <div className="mt-3 flex gap-2">
                  <a
                    href={`mailto:${msg.email}`}
                    className="text-xs px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded hover:bg-blue-500/20 transition-colors"
                  >
                    Répondre
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
