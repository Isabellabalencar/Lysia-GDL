import { useState } from 'react';
import { Activity, Bell, TrendingUp, Users, Bed, AlertCircle, ChevronLeft, ChevronRight, Brain, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Leitos from './Leitos';
import Pacientes from './Pacientes';
import Fluxos from './Fluxos';
import Alertas from './Alertas';
import AIInsights from './AIInsights';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  color: string;
  icon: React.ReactNode;
  trend?: string;
}

function MetricCard({ title, value, subtitle, color, icon, trend }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
      className={`bg-white rounded-2xl p-6 shadow-md border-l-4 ${color} transition-all duration-300`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-500 mb-2">{title}</p>
          <h3 className="text-3xl mb-1">{value}</h3>
          <p className="text-xs text-gray-400">{subtitle}</p>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${color.replace('border-', 'from-')} to-white/20`}>
          {icon}
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center text-xs">
          <TrendingUp className="w-4 h-4 mr-1 text-green-500" />
          <span className="text-green-600">{trend}</span>
        </div>
      )}
    </motion.div>
  );
}

export default function Dashboard({ username, onLogout }: { username: string; onLogout: () => void }) {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // WEBHOOK: Alertas virão do webhook
  // const fetchAlertas = async () => {
  //   const response = await fetch('WEBHOOK_URL_ALERTAS');
  //   const data = await response.json();
  //   setAlertas(data);
  //   // Atualizar hasNewAlerts baseado nos novos alertas
  // };

  const [hasNewAlerts, setHasNewAlerts] = useState(true); // Atualizar quando houver novos alertas do webhook

  const alertsModal = [
    {
      date: '17/01/26 - 14:23:00',
      message: 'Alerta de ILA de triagem cirúrgica: Verificar Leito SX3 - anda Torre 3.',
    },
    {
      date: '17/01/26 - 14:17:00',
      message: 'Alerta de Alta Projetada: PA 100 - Priscila Mendes - Clínica Adulto.',
    },
  ];

  const menuItems = [
    { icon: <Activity className="w-5 h-5" />, label: 'Dashboard', page: 'dashboard' },
    { icon: <Bed className="w-5 h-5" />, label: 'Leitos', page: 'leitos' },
    { icon: <Users className="w-5 h-5" />, label: 'Pacientes', page: 'pacientes' },
    { icon: <Activity className="w-5 h-5" />, label: 'Fluxos', page: 'fluxos' },
    { icon: <Bell className="w-5 h-5" />, label: 'Alertas', page: 'alertas', badge: hasNewAlerts },
    { icon: <Brain className="w-5 h-5" />, label: 'AI Insights', page: 'ai-insights' },
  ];

  const renderContent = () => {
    switch (currentPage) {
      case 'leitos':
        return <Leitos />;
      case 'pacientes':
        return <Pacientes />;
      case 'fluxos':
        return <Fluxos />;
      case 'alertas':
        return <Alertas />;
      case 'ai-insights':
        return <AIInsights />;
      default:
        return <DashboardHome />;
    }
  };

  function DashboardHome() {
    // WEBHOOK: Dados da Fila de Internação virão do webhook
    // const fetchFilaInternacao = async () => {
    //   const response = await fetch('WEBHOOK_URL_FILA_INTERNACAO');
    //   const data = await response.json();
    //   setFilaData(data);
    // };

    // WEBHOOK: Dados do Assistente Virtual de Saúde virão do webhook
    // const fetchAssistenteVirtual = async () => {
    //   const response = await fetch('WEBHOOK_URL_ASSISTENTE_VIRTUAL');
    //   const data = await response.json();
    //   setAssistenteData(data);
    // };

    return (
      <div className="p-8">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl mb-2">Fila de Internação</h2>
              <p className="text-gray-500">Bem-vindo ao painel de gestão hospitalar</p>
            </div>
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAlertModal(true)}
                className="p-3 rounded-full bg-white shadow-md relative"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                {hasNewAlerts && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </motion.button>
              <div className="relative">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => setShowUserMenu(!showUserMenu)}>
                  <div className="text-right">
                    <p className="text-sm">{username}</p>
                    <p className="text-xs text-gray-500">Administrador</p>
                  </div>
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 cursor-pointer"
                  ></motion.div>
                </div>
                
                {/* Dropdown Menu */}
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50"
                    >
                      <motion.button
                        whileHover={{ backgroundColor: '#f3f4f6' }}
                        onClick={() => {
                          setShowUserMenu(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-left text-gray-700 hover:text-red-600 transition-colors"
                      >
                        <LogOut className="w-5 h-5" />
                        <span className="text-sm">Sair</span>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Metrics Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Leitos Disponíveis"
            value="44"
            subtitle="Em toda unidade"
            color="border-teal-500"
            icon={<Bed className="w-6 h-6 text-teal-600" />}
            trend="+8% vs. ontem"
          />
          <MetricCard
            title="Ocupação da Unidade"
            value="69%"
            subtitle="Meta: 75%"
            color="border-cyan-500"
            icon={<Activity className="w-6 h-6 text-cyan-600" />}
          />
          <MetricCard
            title="Alertas Enviados"
            value="2"
            subtitle="Nas últimas 24h"
            color="border-orange-500"
            icon={<AlertCircle className="w-6 h-6 text-orange-600" />}
          />
          <MetricCard
            title="Cirurgias Pendentes"
            value="32"
            subtitle="Aguardando leito"
            color="border-red-500"
            icon={<Users className="w-6 h-6 text-red-600" />}
          />
        </div>

        {/* Assistente Virtual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-2xl p-6 mb-8 text-white shadow-xl"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Activity className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl mb-2">Assistente Virtual de Saúde</h3>
              <p className="text-sm text-white/90 leading-relaxed">
                Estamos com 69% de ocupação e 44 leitos disponíveis. As projeções indicam um aumento nas internações no próximo horário, especialmente infantis e adultas, o que pode elevar nossa taxa de ocupação para aproximadamente 75%. Recomenda-se preparar transferências e acelerar altas previstas para otimizar a disponibilidade de leitos.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Projeções */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-md"
        >
          <h3 className="text-xl mb-6">Projeções - Próximo Horário</h3>
          <div className="grid grid-cols-4 gap-6">
            {[
              { label: 'Volumetria Adulto', value: 14, color: 'text-teal-600' },
              { label: 'Internação Adulto', value: 4, color: 'text-cyan-600' },
              { label: 'Volumetria Infantil', value: 5, color: 'text-blue-600' },
              { label: 'Internação Infantil', value: 2, color: 'text-indigo-600' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 bg-gray-50 rounded-xl"
              >
                <p className="text-sm text-gray-500 mb-2">{item.label}</p>
                <p className={`text-4xl ${item.color}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-gradient-to-b from-teal-700 to-teal-900 text-white shadow-2xl z-10 transition-all duration-300 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="p-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 mb-8"
          >
            {!sidebarCollapsed && (
              <>
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h1 className="text-xl tracking-tight">LYSIA</h1>
                  <p className="text-xs text-teal-200">Health Solutions</p>
                </div>
              </>
            )}
            {sidebarCollapsed && (
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mx-auto">
                <Activity className="w-6 h-6 text-teal-600" />
              </div>
            )}
          </motion.div>

          <nav className="space-y-2">
            {menuItems.map((item, idx) => (
              <motion.button
                key={idx}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentPage(item.page)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all relative ${
                  currentPage === item.page
                    ? 'bg-teal-600 shadow-lg'
                    : 'hover:bg-teal-600/50'
                }`}
              >
                {item.icon}
                {!sidebarCollapsed && <span className="text-sm">{item.label}</span>}
                {item.badge && hasNewAlerts && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </motion.button>
            ))}
          </nav>
        </div>

        {/* Toggle Button na borda direita */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-white text-teal-700 p-2 rounded-full shadow-lg hover:shadow-xl transition-all z-20"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </motion.button>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        {renderContent()}
      </main>

      {/* Alert Modal */}
      <AnimatePresence>
        {showAlertModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAlertModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-2xl w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-orange-100 rounded-xl">
                    <Bell className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-2xl">Alertas Recentes</h3>
                </div>
                <button
                  onClick={() => setShowAlertModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {alertsModal.map((alert, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-4 bg-orange-50 rounded-lg border-l-4 border-orange-400"
                  >
                    <p className="text-xs text-gray-500 mb-2">{alert.date}</p>
                    <p className="text-sm text-gray-700">{alert.message}</p>
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() => setShowAlertModal(false)}
                className="mt-6 w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white py-3 rounded-lg hover:from-teal-700 hover:to-teal-800 transition-all"
              >
                Fechar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}