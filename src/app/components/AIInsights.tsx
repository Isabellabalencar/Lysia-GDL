import { motion } from 'motion/react';
import { Brain, TrendingUp, AlertTriangle, Lightbulb, Activity, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface Insight {
  id: number;
  category: string;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  icon: React.ReactNode;
  color: string;
}

export default function AIInsights() {
  const [insights] = useState<Insight[]>([
    {
      id: 1,
      category: 'Ocupação',
      title: 'Aumento previsto na ocupação de leitos',
      description: 'Com base nos padrões históricos e projeções atuais, esperamos um aumento de 12% na ocupação de leitos nas próximas 6 horas, especialmente no fluxo cirúrgico.',
      impact: 'high',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-red-500 to-orange-500',
    },
    {
      id: 2,
      category: 'Eficiência',
      title: 'Otimização do processo de limpeza',
      description: 'Identificamos que 7 leitos estão aguardando limpeza. Recomendamos priorizar os leitos dos andares 4 e 5 para atender a demanda cirúrgica.',
      impact: 'high',
      icon: <Lightbulb className="w-6 h-6" />,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      id: 3,
      category: 'Previsão',
      title: 'Alta hospitalar programada',
      description: 'Nossa IA prevê que 8 pacientes terão alta nas próximas 24h. Isso pode liberar leitos estratégicos para a fila cirúrgica.',
      impact: 'medium',
      icon: <Activity className="w-6 h-6" />,
      color: 'from-cyan-500 to-teal-500',
    },
    {
      id: 4,
      category: 'Alerta',
      title: 'Capacidade UTI próxima do limite',
      description: 'A UTI está com 4 de 7 leitos ocupados. Com as solicitações pendentes, recomendamos preparar plano de contingência.',
      impact: 'high',
      icon: <AlertTriangle className="w-6 h-6" />,
      color: 'from-red-500 to-pink-500',
    },
    {
      id: 5,
      category: 'Recomendação',
      title: 'Balanceamento de fluxos',
      description: 'O fluxo clínico adulto tem 6 leitos disponíveis. Considere transferências estratégicas para otimizar a distribuição.',
      impact: 'medium',
      icon: <Lightbulb className="w-6 h-6" />,
      color: 'from-teal-500 to-green-500',
    },
  ]);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="p-3 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl">AI Insights - LYSIA</h2>
            <p className="text-gray-500">Análise inteligente e recomendações baseadas em IA</p>
          </div>
        </div>
      </motion.div>

      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 rounded-2xl p-8 mb-8 text-white shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-start gap-4">
            <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
              <Sparkles className="w-10 h-10" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl mb-3">Inteligência Artificial em Ação</h3>
              <p className="text-white/90 leading-relaxed mb-6">
                Nossa IA analisa continuamente dados de ocupação, fluxos de atendimento, padrões históricos e 
                indicadores em tempo real para fornecer insights estratégicos e recomendações que otimizam a 
                gestão hospitalar e melhoram a eficiência operacional.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Análise em tempo real</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  <span>Previsões atualizadas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span>Machine Learning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Insights Gerados', value: insights.length, icon: <Brain />, color: 'border-teal-500 bg-teal-50' },
          { label: 'Alta Prioridade', value: insights.filter(i => i.impact === 'high').length, icon: <AlertTriangle />, color: 'border-red-500 bg-red-50' },
          { label: 'Média Prioridade', value: insights.filter(i => i.impact === 'medium').length, icon: <Activity />, color: 'border-yellow-500 bg-yellow-50' },
          { label: 'Recomendações', value: insights.filter(i => i.category === 'Recomendação').length, icon: <Lightbulb />, color: 'border-cyan-500 bg-cyan-50' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`rounded-xl p-5 shadow-md border-l-4 ${stat.color}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl">{stat.value}</p>
              </div>
              <div className="text-gray-600">
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Insights Cards */}
      <div className="space-y-6">
        {insights.map((insight, idx) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ x: 5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            className="bg-white rounded-2xl p-6 shadow-md border-l-4 border-teal-500 cursor-pointer"
          >
            <div className="flex items-start gap-5">
              <div className={`p-4 rounded-xl bg-gradient-to-br ${insight.color} text-white`}>
                {insight.icon}
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="inline-block px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs mb-2">
                      {insight.category}
                    </span>
                    <h3 className="text-xl mb-2">{insight.title}</h3>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs border ${getImpactColor(insight.impact)}`}>
                    {insight.impact === 'high' ? 'Alta Prioridade' : insight.impact === 'medium' ? 'Média Prioridade' : 'Baixa Prioridade'}
                  </span>
                </div>
                
                <p className="text-gray-600 leading-relaxed mb-4">
                  {insight.description}
                </p>
                
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-teal-600 text-sm hover:text-teal-700"
                >
                  Ver detalhes
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Analysis Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 mt-8 text-white shadow-xl"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
            <Brain className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl mb-3">Resumo da Análise LYSIA AI</h3>
            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-gray-300 mb-2">Última atualização</p>
                <p className="text-lg">17/01/26 - 14:30:00</p>
              </div>
              <div>
                <p className="text-gray-300 mb-2">Próxima análise</p>
                <p className="text-lg">17/01/26 - 15:00:00</p>
              </div>
              <div>
                <p className="text-gray-300 mb-2">Dados analisados</p>
                <p className="text-lg">45 leitos • 19 pacientes • 4 fluxos</p>
              </div>
              <div>
                <p className="text-gray-300 mb-2">Precisão do modelo</p>
                <p className="text-lg">94.5%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
