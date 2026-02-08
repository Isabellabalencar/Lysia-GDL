import { motion } from 'motion/react';
import { TrendingUp, Activity } from 'lucide-react';

interface FlowCardProps {
  title: string;
  data: { label: string; value: number }[];
  available: number;
  color: string;
}

function FlowCard({ title, data, available, color }: FlowCardProps) {
  const colorClasses = {
    teal: 'bg-teal-500',
    emerald: 'bg-emerald-500',
    cyan: 'bg-cyan-500',
    blue: 'bg-blue-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg">{title}</h3>
        <motion.div
          whileHover={{ rotate: 90 }}
          className={`w-16 h-16 rounded-full ${colorClasses[color as keyof typeof colorClasses]} flex items-center justify-center text-white text-2xl`}
        >
          {available >= 0 ? available : Math.abs(available)}
        </motion.div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {data.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-50 rounded-lg p-3 text-center"
          >
            <p className="text-xs text-gray-500 mb-1">{item.label}</p>
            <p className="text-xl">{item.value}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Fluxos() {
  // WEBHOOK: Dados virão do webhook de fila de internação
  // const fetchFilaInternacao = async () => {
  //   const response = await fetch('WEBHOOK_URL_FILA_INTERNACAO');
  //   const data = await response.json();
  //   setFluxosData(data);
  // };

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl mb-2">Fluxos de Atendimentos</h2>
        <p className="text-gray-500">Monitoramento em tempo real dos fluxos de internação e atendimento</p>
      </motion.div>

      {/* Info Banner */}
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
            <h3 className="text-xl mb-2">Visão Geral dos Fluxos</h3>
            <p className="text-sm text-white/90 leading-relaxed">
              Acompanhamento detalhado de todas as filas de atendimento, incluindo cirúrgico, clínico adulto, clínico infantil e UTI. 
              Os dados são atualizados automaticamente via webhook para garantir informações em tempo real.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Fluxos Cards */}
      <div className="space-y-6">
        <FlowCard
          title="Cirúrgico"
          color="teal"
          available={-9}
          data={[
            { label: 'Cirurgias Pendentes', value: 32 },
            { label: 'Em Procedimento', value: 5 },
            { label: 'Potencial Leitos', value: 28 },
            { label: 'Leitos Livres', value: 18 },
            { label: 'Leitos Aguar Limpeza', value: 7 },
            { label: 'Leitos em Higiene', value: 3 },
            { label: 'Leitos Ocupados', value: 25 },
          ]}
        />

        <FlowCard
          title="Clínico Adulto"
          color="emerald"
          available={6}
          data={[
            { label: 'Transbordo do Centro Cirúrgico', value: 9 },
            { label: 'Solicitações PS', value: 15 },
            { label: 'Potencial Leitos', value: 4 },
            { label: 'Leitos Livres', value: 37 },
            { label: 'Leitos Aguar Limpeza', value: 8 },
            { label: 'Leitos em Higiene', value: 8 },
            { label: 'Leitos Ocupados', value: 14 },
          ]}
        />

        <FlowCard
          title="Clínico Infantil"
          color="cyan"
          available={13}
          data={[
            { label: 'Solicitações PS Infantil', value: 15 },
            { label: 'Potencial Leitos', value: 4 },
            { label: 'Leitos Livres', value: 37 },
            { label: 'Leitos Aguar Limpeza', value: 8 },
            { label: 'Leitos em Higiene', value: 8 },
            { label: 'Leitos Ocupados', value: 14 },
          ]}
        />

        <FlowCard
          title="UTI Adulto"
          color="blue"
          available={10}
          data={[
            { label: 'Solicitações UTI Adulto', value: 3 },
            { label: 'Potencial Leitos', value: 4 },
            { label: 'Leitos Livres', value: 37 },
            { label: 'Leitos Aguar Limpeza', value: 8 },
            { label: 'Leitos em Higiene', value: 8 },
            { label: 'Leitos Ocupados', value: 14 },
          ]}
        />
      </div>

      {/* Projeções */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 mt-8 shadow-md"
      >
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-6 h-6 text-teal-600" />
          <h3 className="text-xl">Projeções - Próximo Horário</h3>
        </div>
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
