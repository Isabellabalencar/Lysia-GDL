import { useState } from 'react';
import { Bed, Search, Filter, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

interface Leito {
  andar: string;
  leito: string;
  nome_paciente: string;
  status: string;
  data_entrada: string;
  alta_prevista: string;
  fluxo: string;
}

export default function Leitos() {
  // WEBHOOK: Substituir dados fixos pelo webhook de leitos
  // const fetchLeitos = async () => {
  //   const response = await fetch('WEBHOOK_URL_LEITOS');
  //   const data = await response.json();
  //   setLeitos(data);
  // };
  
  const [leitos] = useState<Leito[]>([
    { andar: '4 andar', leito: '401', nome_paciente: 'H.L.D', status: 'Ocupado', data_entrada: '14/01/26', alta_prevista: '18/01/26', fluxo: 'Cirurgico' },
    { andar: '4 andar', leito: '402', nome_paciente: 'M.R.S', status: 'Ocupado', data_entrada: '15/01/26', alta_prevista: '19/01/26', fluxo: 'Cirurgico' },
    { andar: '4 andar', leito: '403', nome_paciente: 'J.A.C', status: 'Ocupado', data_entrada: '13/01/26', alta_prevista: '17/01/26', fluxo: 'Cirurgico' },
    { andar: '4 andar', leito: '404', nome_paciente: 'L.F.P', status: 'Ocupado', data_entrada: '14/01/26', alta_prevista: '20/01/26', fluxo: 'Cirurgico' },
    { andar: '4 andar', leito: '405', nome_paciente: '', status: 'Aguardando Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Cirurgico' },
    { andar: '4 andar', leito: '406', nome_paciente: '', status: 'Em Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Cirurgico' },
    { andar: '4 andar', leito: '407', nome_paciente: 'C.M.O', status: 'Ocupado', data_entrada: '15/01/26', alta_prevista: '18/01/26', fluxo: 'Cirurgico' },
    { andar: '4 andar', leito: '408', nome_paciente: '', status: 'Em Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Cirurgico' },
    { andar: '4 andar', leito: '409', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '501', nome_paciente: '', status: 'Em Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '502', nome_paciente: 'R.T.A', status: 'Ocupado', data_entrada: '14/01/26', alta_prevista: '19/01/26', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '503', nome_paciente: 'P.H.N', status: 'Ocupado', data_entrada: '13/01/26', alta_prevista: '18/01/26', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '504', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '505', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '506', nome_paciente: 'A.L.B', status: 'Ocupado', data_entrada: '15/01/26', alta_prevista: '20/01/26', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '507', nome_paciente: 'D.S.F', status: 'Ocupado', data_entrada: '14/01/26', alta_prevista: '18/01/26', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '508', nome_paciente: '', status: 'Em Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '509', nome_paciente: 'G.M.R', status: 'Ocupado', data_entrada: '13/01/26', alta_prevista: '17/01/26', fluxo: 'Cirurgico' },
    { andar: '5 andar', leito: '510', nome_paciente: '', status: 'Em Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Cirurgico' },
    { andar: '7 andar', leito: '701', nome_paciente: 'I.L.M', status: 'Ocupado', data_entrada: '13/01/26', alta_prevista: '', fluxo: 'UTI' },
    { andar: '7 andar', leito: '702', nome_paciente: 'S.P.F', status: 'Ocupado', data_entrada: '13/01/26', alta_prevista: '', fluxo: 'UTI' },
    { andar: '7 andar', leito: '703', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'UTI' },
    { andar: '7 andar', leito: '704', nome_paciente: 'W.N.B', status: 'Ocupado', data_entrada: '13/01/26', alta_prevista: '', fluxo: 'UTI' },
    { andar: '7 andar', leito: '705', nome_paciente: 'H.R.T', status: 'Ocupado', data_entrada: '13/01/26', alta_prevista: '', fluxo: 'UTI' },
    { andar: '7 andar', leito: '706', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'UTI' },
    { andar: '7 andar', leito: '707', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'UTI' },
    { andar: '6 andar', leito: '601', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '6 andar', leito: '602', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '6 andar', leito: '603', nome_paciente: '', status: 'Aguardando Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '6 andar', leito: '604', nome_paciente: 'R.M.S', status: 'Ocupado', data_entrada: '14/01/26', alta_prevista: '18/01/26', fluxo: 'Adulto' },
    { andar: '6 andar', leito: '605', nome_paciente: '', status: 'Em Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '6 andar', leito: '606', nome_paciente: 'L.C.A', status: 'Ocupado', data_entrada: '15/01/26', alta_prevista: '19/01/26', fluxo: 'Adulto' },
    { andar: '6 andar', leito: '607', nome_paciente: '', status: 'Em Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '6 andar', leito: '608', nome_paciente: 'D.P.O', status: 'Ocupado', data_entrada: '13/01/26', alta_prevista: '17/01/26', fluxo: 'Adulto' },
    { andar: '6 andar', leito: '609', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '6 andar', leito: '610', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '8 andar', leito: '801', nome_paciente: '', status: 'Aguardando Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '8 andar', leito: '802', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '8 andar', leito: '803', nome_paciente: '', status: 'Aguardando Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '8 andar', leito: '804', nome_paciente: 'F.H.T', status: 'Ocupado', data_entrada: '14/01/26', alta_prevista: '20/01/26', fluxo: 'Adulto' },
    { andar: '8 andar', leito: '805', nome_paciente: '', status: 'Em Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '8 andar', leito: '806', nome_paciente: 'A.N.R', status: 'Ocupado', data_entrada: '15/01/26', alta_prevista: '18/01/26', fluxo: 'Adulto' },
    { andar: '8 andar', leito: '807', nome_paciente: '', status: 'Em Limpeza', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '8 andar', leito: '808', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
    { andar: '8 andar', leito: '809', nome_paciente: '', status: 'Disponivel', data_entrada: '', alta_prevista: '', fluxo: 'Adulto' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterAndar, setFilterAndar] = useState('Todos');
  const [filterStatus, setFilterStatus] = useState('Todos');
  const [filterFluxo, setFilterFluxo] = useState('Todos');

  const andares = ['Todos', ...Array.from(new Set(leitos.map(l => l.andar)))];
  const statusOptions = ['Todos', ...Array.from(new Set(leitos.map(l => l.status)))];
  const fluxoOptions = ['Todos', ...Array.from(new Set(leitos.map(l => l.fluxo)))];

  const filteredLeitos = leitos.filter(leito => {
    const matchSearch = 
      leito.leito.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leito.nome_paciente.toLowerCase().includes(searchTerm.toLowerCase());
    const matchAndar = filterAndar === 'Todos' || leito.andar === filterAndar;
    const matchStatus = filterStatus === 'Todos' || leito.status === filterStatus;
    const matchFluxo = filterFluxo === 'Todos' || leito.fluxo === filterFluxo;
    
    return matchSearch && matchAndar && matchStatus && matchFluxo;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ocupado':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'Disponivel':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'Em Limpeza':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'Aguardando Limpeza':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const stats = {
    total: leitos.length,
    ocupados: leitos.filter(l => l.status === 'Ocupado').length,
    disponiveis: leitos.filter(l => l.status === 'Disponivel').length,
    emLimpeza: leitos.filter(l => l.status === 'Em Limpeza').length,
    aguardandoLimpeza: leitos.filter(l => l.status === 'Aguardando Limpeza').length,
  };

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl mb-2">Gestão de Leitos</h2>
        <p className="text-gray-500">Visão geral e gerenciamento dos leitos hospitalares</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-5 gap-4 mb-8">
        {[
          { label: 'Total de Leitos', value: stats.total, color: 'border-teal-500', bgColor: 'bg-teal-50' },
          { label: 'Ocupados', value: stats.ocupados, color: 'border-red-500', bgColor: 'bg-red-50' },
          { label: 'Disponíveis', value: stats.disponiveis, color: 'border-green-500', bgColor: 'bg-green-50' },
          { label: 'Em Limpeza', value: stats.emLimpeza, color: 'border-blue-500', bgColor: 'bg-blue-50' },
          { label: 'Aguardando Limpeza', value: stats.aguardandoLimpeza, color: 'border-yellow-500', bgColor: 'bg-yellow-50' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`${stat.bgColor} rounded-xl p-4 border-l-4 ${stat.color}`}
          >
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <p className="text-3xl">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-md mb-6"
      >
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por leito ou paciente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <Filter className="w-5 h-5 text-gray-500" />
            
            <select
              value={filterAndar}
              onChange={(e) => setFilterAndar(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none bg-white pr-8"
            >
              {andares.map(andar => (
                <option key={andar} value={andar}>{andar}</option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none bg-white pr-8"
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>

            <select
              value={filterFluxo}
              onChange={(e) => setFilterFluxo(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none bg-white pr-8"
            >
              {fluxoOptions.map(fluxo => (
                <option key={fluxo} value={fluxo}>{fluxo}</option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Leitos Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-md overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-teal-600 to-teal-700 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm">Andar</th>
                <th className="px-6 py-4 text-left text-sm">Leito</th>
                <th className="px-6 py-4 text-left text-sm">Paciente</th>
                <th className="px-6 py-4 text-left text-sm">Status</th>
                <th className="px-6 py-4 text-left text-sm">Data Entrada</th>
                <th className="px-6 py-4 text-left text-sm">Alta Prevista</th>
                <th className="px-6 py-4 text-left text-sm">Fluxo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredLeitos.map((leito, idx) => (
                <motion.tr
                  key={idx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.02 }}
                  whileHover={{ backgroundColor: '#f9fafb' }}
                  className="cursor-pointer"
                >
                  <td className="px-6 py-4 text-sm text-gray-700">{leito.andar}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 text-teal-600" />
                      <span className="text-sm">{leito.leito}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{leito.nome_paciente || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs border ${getStatusColor(leito.status)}`}>
                      {leito.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{leito.data_entrada || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{leito.alta_prevista || '-'}</td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-xs">
                      {leito.fluxo}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredLeitos.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            <Bed className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Nenhum leito encontrado com os filtros aplicados</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
