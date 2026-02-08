import { motion } from 'motion/react';
import { AlertCircle, Bell, Clock, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface Alert {
  id: number;
  date: string;
  message: string;
  type: 'warning' | 'info' | 'critical';
  read: boolean;
}

export default function Alertas() {
  // WEBHOOK: Substituir dados fixos pelo webhook de alertas
  // const fetchAlertas = async () => {
  //   const response = await fetch('WEBHOOK_URL_ALERTAS');
  //   const data = await response.json();
  //   setAlertas(data);
  // };

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: 1,
      date: '17/01/26 - 14:23:00',
      message: 'Alerta de ILA de triagem cirúrgica: Verificar Leito SX3 - anda Torre 3.',
      type: 'warning',
      read: false,
    },
    {
      id: 2,
      date: '17/01/26 - 14:17:00',
      message: 'Alerta de Alta Projetada: PA 100 - Priscila Mendes - Clínica Adulto.',
      type: 'info',
      read: false,
    },
    {
      id: 3,
      date: '17/01/26 - 13:45:00',
      message: 'Ocupação UTI crítica: 85% de ocupação. Preparar transferências.',
      type: 'critical',
      read: true,
    },
    {
      id: 4,
      date: '17/01/26 - 12:30:00',
      message: 'Leito 502 - 5º andar: Paciente com alta prevista para hoje.',
      type: 'info',
      read: true,
    },
    {
      id: 5,
      date: '17/01/26 - 11:15:00',
      message: 'Fila cirúrgica: 32 cirurgias pendentes. Atenção para disponibilidade de leitos.',
      type: 'warning',
      read: true,
    },
    {
      id: 6,
      date: '17/01/26 - 10:00:00',
      message: 'Limpeza de leitos atrasada: 7 leitos aguardando higienização.',
      type: 'warning',
      read: true,
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(alert => !alert.read);

  const unreadCount = alerts.filter(a => !a.read).length;

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-400 text-red-700';
      case 'warning':
        return 'bg-orange-50 border-orange-400 text-orange-700';
      case 'info':
        return 'bg-cyan-50 border-cyan-400 text-cyan-700';
      default:
        return 'bg-gray-50 border-gray-400 text-gray-700';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'warning':
        return <Bell className="w-5 h-5 text-orange-600" />;
      case 'info':
        return <Clock className="w-5 h-5 text-cyan-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  const markAsRead = (id: number) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, read: true } : alert
    ));
  };

  const markAllAsRead = () => {
    setAlerts(alerts.map(alert => ({ ...alert, read: true })));
  };

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl mb-2">Central de Alertas</h2>
            <p className="text-gray-500">Monitoramento e gerenciamento de alertas do sistema</p>
          </div>
          {unreadCount > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={markAllAsRead}
              className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
            >
              Marcar todos como lidos
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-5 shadow-md border-l-4 border-teal-500"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total de Alertas</p>
              <p className="text-3xl">{alerts.length}</p>
            </div>
            <Bell className="w-8 h-8 text-teal-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-5 shadow-md border-l-4 border-orange-500"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Não Lidos</p>
              <p className="text-3xl">{unreadCount}</p>
            </div>
            <div className="relative">
              <Bell className="w-8 h-8 text-orange-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs">
                  {unreadCount}
                </span>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-5 shadow-md border-l-4 border-red-500"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Críticos</p>
              <p className="text-3xl">{alerts.filter(a => a.type === 'critical').length}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl p-5 shadow-md border-l-4 border-cyan-500"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Informativos</p>
              <p className="text-3xl">{alerts.filter(a => a.type === 'info').length}</p>
            </div>
            <Clock className="w-8 h-8 text-cyan-600" />
          </div>
        </motion.div>
      </div>

      {/* Filter Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-4 shadow-md mb-6"
      >
        <div className="flex gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg transition-all ${
              filter === 'all'
                ? 'bg-teal-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Todos os Alertas
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-6 py-2 rounded-lg transition-all relative ${
              filter === 'unread'
                ? 'bg-teal-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Não Lidos
            {unreadCount > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-red-500 text-white rounded-full text-xs">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </motion.div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.map((alert, idx) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ x: 5 }}
            onClick={() => !alert.read && markAsRead(alert.id)}
            className={`p-5 rounded-xl border-l-4 cursor-pointer transition-all ${getAlertColor(alert.type)} ${
              !alert.read ? 'shadow-lg' : 'shadow-md opacity-75'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="mt-1">
                {getAlertIcon(alert.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-gray-500 flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    {alert.date}
                  </p>
                  {!alert.read && (
                    <span className="px-3 py-1 bg-red-500 text-white rounded-full text-xs">
                      Novo
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed">{alert.message}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </motion.div>
        ))}
      </div>

      {filteredAlerts.length === 0 && (
        <div className="bg-white rounded-xl p-12 text-center text-gray-500 shadow-md">
          <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Nenhum alerta encontrado</p>
        </div>
      )}
    </div>
  );
}
