import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { visitsService, contactMessagesService } from '@/lib/supabase-services-enhanced';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, X, Eye, Mail } from 'lucide-react';
import AdminProfile from '@/components/Admin/AdminProfile';
import AdminAbout from '@/components/Admin/AdminAbout';
import AdminSkills from '@/components/Admin/AdminSkills';
import AdminProjectsEnhanced from '@/components/Admin/AdminProjects-Enhanced';
import AdminDataProjects from '@/components/Admin/AdminDataProjects';
import AdminContact from '@/components/Admin/AdminContact';
import AdminExperienceEducation from '@/components/Admin/AdminExperienceEducation';
import { Card } from '@/components/ui/card';

type TabType = 'dashboard' | 'profile' | 'about' | 'skills' | 'projects' | 'data-projects' | 'contact' | 'messages' | 'experience-education';

export default function AdminDashboardEnhanced() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [visitStats, setVisitStats] = useState({ total: 0, daily: 0 });
  const [messages, setMessages] = useState<any[]>([]);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          window.location.href = '/admin/login';
          return;
        }
        setUser(user);
      } catch (error) {
        console.error('Auth check failed:', error);
        window.location.href = '/admin/login';
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Load visit stats and messages
  useEffect(() => {
    const loadStats = async () => {
      try {
        const stats = await visitsService.getVisitStats();
        setVisitStats(stats);

        const msgs = await contactMessagesService.getMessages();
        setMessages(msgs);
      } catch (error) {
        console.error('Error loading stats:', error);
      } finally {
        setStatsLoading(false);
      }
    };

    if (!loading && user) {
      loadStats();
      // Refresh stats every 30 seconds
      const interval = setInterval(loadStats, 30000);
      return () => clearInterval(interval);
    }
  }, [loading, user]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
          <p className="mt-4 text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'dashboard' as TabType, label: 'Tableau de bord', icon: '📊' },
    { id: 'profile' as TabType, label: 'Profil', icon: '👤' },
    { id: 'about' as TabType, label: 'À propos', icon: 'ℹ️' },
    { id: 'skills' as TabType, label: 'Compétences', icon: '⚙️' },
    { id: 'projects' as TabType, label: 'Projets', icon: '🚀' },
    { id: 'data-projects' as TabType, label: 'Portfolio Data', icon: '📈' },
    { id: 'contact' as TabType, label: 'Contact', icon: '📧' },
    { id: 'messages' as TabType, label: 'Messages', icon: '💬' },
    { id: 'experience-education' as TabType, label: 'Expérience & Formation', icon: '🎓' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="flex items-center justify-between h-16 px-4 md:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <h1 className="text-2xl font-bold">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">{user?.email}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="flex items-center gap-2"
            >
              <LogOut className="h-4 w-4" />
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="w-64 border-r border-border bg-muted/30 p-6 overflow-y-auto max-h-[calc(100vh-64px)]">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                   
                  }}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'bg-blue-500 text-white'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Tableau de bord</h2>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Visites totales</p>
                      <p className="text-3xl font-bold">
                        {statsLoading ? '...' : visitStats.total}
                      </p>
                    </div>
                    <Eye className="h-12 w-12 text-blue-500 opacity-20" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Visites aujourd'hui</p>
                      <p className="text-3xl font-bold">
                        {statsLoading ? '...' : visitStats.daily}
                      </p>
                    </div>
                    <Eye className="h-12 w-12 text-green-500 opacity-20" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Messages reçus</p>
                      <p className="text-3xl font-bold">
                        {statsLoading ? '...' : messages.length}
                      </p>
                    </div>
                    <Mail className="h-12 w-12 text-purple-500 opacity-20" />
                  </div>
                </Card>
              </div>

              {/* Recent Messages */}
              <div>
                <h3 className="text-xl font-bold mb-4">Messages récents</h3>
                <div className="space-y-3">
                  {messages.slice(0, 5).map((msg) => (
                    <Card key={msg.id} className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold">{msg.name}</p>
                          <p className="text-sm text-muted-foreground">{msg.email}</p>
                          <p className="text-sm mt-2 line-clamp-2">{msg.message}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(msg.created_at).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    </Card>
                  ))}
                  {messages.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">Aucun message</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Other Tabs */}
          {activeTab === 'profile' && <AdminProfile />}
          {activeTab === 'about' && <AdminAbout />}
          {activeTab === 'skills' && <AdminSkills />}
          {activeTab === 'projects' && <AdminProjectsEnhanced />}
          {activeTab === 'data-projects' && <AdminDataProjects />}
          {activeTab === 'contact' && <AdminContact />}
          {activeTab === 'experience-education' && <AdminExperienceEducation />}

          {/* Messages Tab */}
          {activeTab === 'messages' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Messages de contact</h2>
              <div className="space-y-4">
                {messages.map((msg) => (
                  <Card key={msg.id} className="p-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-lg">{msg.name}</p>
                          <p className="text-sm text-muted-foreground">{msg.email}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(msg.created_at).toLocaleString('fr-FR')}
                        </span>
                      </div>
                      {msg.subject && (
                        <p className="font-medium">Sujet: {msg.subject}</p>
                      )}
                      <p className="text-muted-foreground">{msg.message}</p>
                    </div>
                  </Card>
                ))}
                {messages.length === 0 && (
                  <p className="text-center text-muted-foreground py-12">Aucun message</p>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
