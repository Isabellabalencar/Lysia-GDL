import { useState } from 'react';
import { Search, User, Calendar, Bed, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface Paciente {
  nome: string;
  leito: string;
  andar: string;
  data_entrada: string;
  alta_prevista: string;
  fluxo: string;
  idade?: number;
  diagnostico?: string;
}

export default function Pacientes() {
  // WEBHOOK: Substituir dados fixos pelo webhook de pacientes
  // const fetchPacientes = async () => {
  //   const response = await fetch('WEBHOOK_URL_PACIENTES');
  //   const data = await response.json();
  //   setPacientes(data);
  // };

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPaciente, setSelectedPaciente] = useState<Paciente | null>(null);

  // Dados dos pacientes (apenas com status "Ocupado")
  const pacientes: Paciente[] = [
    { nome: 'H.L.D', leito: '401', andar: '4 andar', data_entrada: '14/01/26', alta_prevista: '18/01/26', fluxo: 'Cirurgico', idade: 45, diagnostico: 'Pós-operatório cirurgia abdominal' },
    { nome: 'M.R.S', leito: '402', andar: '4 andar', data_entrada: '15/01/26', alta_prevista: '19/01/26', fluxo: 'Cirurgico', idade: 52, diagnostico: 'Cirurgia ortopédica - recuperação' },
    { nome: 'J.A.C', leito: '403', andar: '4 andar', data_entrada: '13/01/26', alta_prevista: '17/01/26', fluxo: 'Cirurgico', idade: 38, diagnostico: 'Pós-operatório cirurgia cardíaca' },
    { nome: 'L.F.P', leito: '404', andar: '4 andar', data_entrada: '14/01/26', alta_prevista: '20/01/26', fluxo: 'Cirurgico', idade: 61, diagnostico: 'Cirurgia vascular' },
    { nome: 'C.M.O', leito: '407', andar: '4 andar', data_entrada: '15/01/26', alta_prevista: '18/01/26', fluxo: 'Cirurgico', idade: 29, diagnostico: 'Apendicectomia' },
    { nome: 'R.T.A', leito: '502', andar: '5 andar', data_entrada: '14/01/26', alta_prevista: '19/01/26', fluxo: 'Cirurgico', idade: 47, diagnostico: 'Cirurgia neurológica' },
    { nome: 'P.H.N', leito: '503', andar: '5 andar', data_entrada: '13/01/26', alta_prevista: '18/01/26', fluxo: 'Cirurgico', idade: 55, diagnostico: 'Cirurgia torácica' },
    { nome: 'A.L.B', leito: '506', andar: '5 andar', data_entrada: '15/01/26', alta_prevista: '20/01/26', fluxo: 'Cirurgico', idade: 43, diagnostico: 'Cirurgia ginecológica' },
    { nome: 'D.S.F', leito: '507', andar: '5 andar', data_entrada: '14/01/26', alta_prevista: '18/01/26', fluxo: 'Cirurgico', idade: 36, diagnostico: 'Cirurgia urológica' },
    { nome: 'G.M.R', leito: '509', andar: '5 andar', data_entrada: '13/01/26', alta_prevista: '17/01/26', fluxo: 'Cirurgico', idade: 59, diagnostico: 'Pós-operatório geral' },
    { nome: 'I.L.M', leito: '701', andar: '7 andar', data_entrada: '13/01/26', alta_prevista: '', fluxo: 'UTI', idade: 68, diagnostico: 'Insuficiência respiratória aguda' },
    { nome: 'S.P.F', leito: '702', andar: '7 andar', data_entrada: '13/01/26', alta_prevista: '', fluxo: 'UTI', idade: 72, diagnostico: 'Sepse' },
    { nome: 'W.N.B', leito: '704', andar: '7 andar', data_entrada: '13/01/26', alta_prevista: '', fluxo: 'UTI', idade: 54, diagnostico: 'AVC isquêmico' },
    { nome: 'H.R.T', leito: '705', andar: '7 andar', data_entrada: '13/01/26', alta_prevista: '', fluxo: 'UTI', idade: 61, diagnostico: 'Infarto agudo do miocárdio' },
    { nome: 'R.M.S', leito: '604', andar: '6 andar', data_entrada: '14/01/26', alta_prevista: '18/01/26', fluxo: 'Adulto', idade: 42, diagnostico: 'Pneumonia bacteriana' },
    { nome: 'L.C.A', leito: '606', andar: '6 andar', data_entrada: '15/01/26', alta_prevista: '19/01/26', fluxo: 'Adulto', idade: 35, diagnostico: 'Infecção urinária grave' },
    { nome: 'D.P.O', leito: '608', andar: '6 andar', data_entrada: '13/01/26', alta_prevista: '17/01/26', fluxo: 'Adulto', idade: 48, diagnostico: 'Diabetes descompensada' },
    { nome: 'F.H.T', leito: '804', andar: '8 andar', data_entrada: '14/01/26', alta_prevista: '20/01/26', fluxo: 'Adulto', idade: 56, diagnostico: 'Celulite infecciosa' },
    { nome: 'A.N.R', leito: '806', andar: '8 andar', data_entrada: '15/01/26', alta_prevista: '18/01/26', fluxo: 'Adulto', idade: 39, diagnostico: 'Gastroenterite aguda' },
  ];

  const filteredPacientes = pacientes.filter(paciente =>
    paciente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paciente.leito.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paciente.fluxo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getFluxoColor = (fluxo: string) => {
    switch (fluxo) {
      case 'Cirurgico':
        return 'bg-teal-100 text-teal-700';
      case 'UTI':
        return 'bg-red-100 text-red-700';
      case 'Adulto':
        return 'bg-cyan-100 text-cyan-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl mb-2">Pacientes Internados</h2>
        <p className="text-gray-500">Gerenciamento e informações dos pacientes atualmente hospitalizados</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total de Pacientes', value: pacientes.length, color: 'border-teal-500', bgColor: 'bg-teal-50' },
          { label: 'Cirúrgico', value: pacientes.filter(p => p.fluxo === 'Cirurgico').length, color: 'border-cyan-500', bgColor: 'bg-cyan-50' },
          { label: 'UTI', value: pacientes.filter(p => p.fluxo === 'UTI').length, color: 'border-red-500', bgColor: 'bg-red-50' },
          { label: 'Clínico Adulto', value: pacientes.filter(p => p.fluxo === 'Adulto').length, color: 'border-orange-500', bgColor: 'bg-orange-50' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`${stat.bgColor} rounded-xl p-5 border-l-4 ${stat.color}`}
          >
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <p className="text-3xl">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl p-6 shadow-md mb-6"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar paciente por nome, leito ou fluxo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </motion.div>

      {/* Pacientes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPacientes.map((paciente, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            onClick={() => setSelectedPaciente(paciente)}
            className="bg-white rounded-xl p-6 shadow-md cursor-pointer border-l-4 border-teal-500"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg">{paciente.nome}</h3>
                  <p className="text-xs text-gray-500">{paciente.idade} anos</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs ${getFluxoColor(paciente.fluxo)}`}>
                {paciente.fluxo}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Bed className="w-4 h-4 text-teal-600" />
                <span>Leito {paciente.leito} - {paciente.andar}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4 text-teal-600" />
                <span>Entrada: {paciente.data_entrada}</span>
              </div>
              {paciente.alta_prevista && (
                <div className="flex items-center gap-2 text-gray-600">
                  <Activity className="w-4 h-4 text-teal-600" />
                  <span>Alta prevista: {paciente.alta_prevista}</span>
                </div>
              )}
              {paciente.diagnostico && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Diagnóstico</p>
                  <p className="text-sm text-gray-700">{paciente.diagnostico}</p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {filteredPacientes.length === 0 && (
        <div className="bg-white rounded-xl p-12 text-center text-gray-500 shadow-md">
          <User className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Nenhum paciente encontrado</p>
        </div>
      )}

      {/* Modal de Detalhes do Paciente */}
      {selectedPaciente && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPaciente(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white">
                  <User className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl mb-1">{selectedPaciente.nome}</h2>
                  <p className="text-gray-500">{selectedPaciente.idade} anos</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedPaciente(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-teal-50 rounded-lg p-4 border-l-4 border-teal-500">
                  <p className="text-xs text-gray-500 mb-1">Leito</p>
                  <p className="text-xl">{selectedPaciente.leito}</p>
                  <p className="text-sm text-gray-600">{selectedPaciente.andar}</p>
                </div>
                <div className="bg-cyan-50 rounded-lg p-4 border-l-4 border-cyan-500">
                  <p className="text-xs text-gray-500 mb-1">Fluxo</p>
                  <p className="text-xl">{selectedPaciente.fluxo}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-2">Data de Entrada</p>
                <p className="text-lg">{selectedPaciente.data_entrada}</p>
              </div>

              {selectedPaciente.alta_prevista && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-500 mb-2">Alta Prevista</p>
                  <p className="text-lg">{selectedPaciente.alta_prevista}</p>
                </div>
              )}

              {selectedPaciente.diagnostico && (
                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
                  <p className="text-xs text-gray-500 mb-2">Diagnóstico</p>
                  <p className="text-base text-gray-700">{selectedPaciente.diagnostico}</p>
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedPaciente(null)}
              className="mt-6 w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white py-3 rounded-lg hover:from-teal-700 hover:to-teal-800 transition-all"
            >
              Fechar
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
