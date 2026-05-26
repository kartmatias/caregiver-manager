import { useState } from 'react';
import { router } from '@inertiajs/react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Responsavel {
  id: number;
  name: string;
}

interface Anexo {
  id: number;
  caminho_arquivo: string;
}

interface Plantao {
  id: number;
  cuidador: { user: { name: string } };
}

interface Ocorrencia {
  id: number;
  plantao: Plantao;
  horario: string;
  tipo: string;
  descricao: string;
  responsavel: Responsavel;
  anexos: Anexo[];
}

interface Props {
  medicoes: Ocorrencia[];
}

export default function OcorrenciasIndex({ medicoes }: Props) {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [formData, setFormData] = useState({
    plantao_id: '',
    tipo: '',
    descricao: '',
  });
  const [salvando, setSalvando] = useState(false);

  const criarOcorrencia = (e: React.FormEvent) => {
    e.preventDefault();
    setSalvando(true);
    const data = new FormData();
    data.append('plantao_id', formData.plantao_id);
    data.append('tipo', formData.tipo);
    data.append('descricao', formData.descricao);
    router.post('/ocorrencias', data, {
      onFinish: () => {
        setSalvando(false);
        setMostrarModal(false);
        setFormData({ plantao_id: '', tipo: '', descricao: '' });
      },
    });
  };

  const excluirOcorrencia = (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta ocorrência?')) {
      router.delete(`/ocorrencias/${id}`);
    }
  };

  const tiposOcorrência = [
    'Queda',
    'Falha de medicação',
    'Alteração de comportamento',
    'Emergência médica',
    'Problema de equipamentos',
    'Reclamação familiar',
    'Outro',
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif text-stone-900 tracking-tight">Ocorrências</h1>
            <p className="mt-1 text-stone-500 font-light">Registro de incidentes e eventos</p>
          </div>
          <button
            onClick={() => setMostrarModal(true)}
            className="px-6 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors"
          >
            + Nova Ocorrência
          </button>
        </div>

        <div className="space-y-4">
          {medicoes.map((ocorrencia) => (
            <div key={ocorrencia.id} className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      ocorrencia.tipo === 'Emergência médica'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {ocorrencia.tipo}
                    </span>
                    <span className="text-sm text-stone-500">
                      {format(parseISO(ocorrencia.horario), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR })}
                    </span>
                  </div>
                  <p className="text-stone-800">{ocorrencia.descricao}</p>
                  <div className="mt-3 flex items-center gap-4 text-sm text-stone-500">
                    <span>Cuidador: {ocorrencia.plantao?.cuidador?.user?.name || '—'}</span>
                    <span>Responsável: {ocorrencia.responsavel?.name || '—'}</span>
                    {ocorrencia.anexos?.length > 0 && (
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                        {ocorrencia.anexos.length} anexo(s)
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => excluirOcorrencia(ocorrencia.id)}
                  className="p-2 text-stone-400 hover:text-red-500 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}

          {medicoes.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-stone-200">
              <p className="text-stone-500">Nenhuma ocorrência registrada.</p>
            </div>
          )}
        </div>
      </div>

      {mostrarModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-serif text-stone-900 mb-4">Nova Ocorrência</h2>
            <form onSubmit={criarOcorrencia} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Tipo</label>
                <select
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                  required
                >
                  <option value="">Selecione...</option>
                  {tiposOcorrência.map((tipo) => (
                    <option key={tipo} value={tipo}>{tipo}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Descrição</label>
                <textarea
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                  required
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setMostrarModal(false)}
                  className="flex-1 px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvando}
                  className="flex-1 px-4 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors disabled:opacity-50"
                >
                  {salvando ? 'Salvando...' : 'Salvar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}