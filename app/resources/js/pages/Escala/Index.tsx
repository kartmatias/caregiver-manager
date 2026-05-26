import { useState } from 'react';
import { router } from '@inertiajs/react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Cuidador {
  id: number;
  user: { name: string; email: string };
}

interface Plantao {
  id: number;
  cuidador: Cuidador;
  inicio: string;
  fim: string;
  bloco_horas: number;
}

interface Escala {
  id: number;
  mes: number;
  ano: number;
  status: 'rascunho' | 'revisao' | 'publicada';
  plantoes: Plantao[];
}

interface Props {
  escalas: Escala[];
}

const meses = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

const statusCores: Record<string, string> = {
  rascunho: 'bg-amber-100 text-amber-800 border-amber-200',
  revisao: 'bg-blue-100 text-blue-800 border-blue-200',
  publicada: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export default function EscalaIndex({ escalas }: Props) {
  const [gerando, setGerando] = useState(false);
  const [mesSelecionado, setMesSelecionado] = useState(new Date().getMonth() + 1);
  const [anoSelecionado, setAnoSelecionado] = useState(new Date().getFullYear());

  const gerarEscala = () => {
    setGerando(true);
    router.post('/escalas', { mes: mesSelecionado, ano: anoSelecionado }, {
      onFinish: () => setGerando(false),
    });
  };

  const publicarEscala = (id: number) => {
    router.post(`/escalas/${id}/publicar`);
  };

  const excluirEscala = (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta escala?')) {
      router.delete(`/escalas/${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif text-stone-900 tracking-tight">Escalas</h1>
            <p className="mt-1 text-stone-500 font-light">Gerencie as escalas de plantão dos cuidadores</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 mb-8">
          <h2 className="text-lg font-medium text-stone-800 mb-4">Gerar Nova Escala</h2>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <select
                value={mesSelecionado}
                onChange={(e) => setMesSelecionado(Number(e.target.value))}
                className="px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-400 focus:border-transparent bg-white"
              >
                {meses.map((mes, i) => (
                  <option key={i} value={i + 1}>{mes}</option>
                ))}
              </select>
              <select
                value={anoSelecionado}
                onChange={(e) => setAnoSelecionado(Number(e.target.value))}
                className="px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-400 focus:border-transparent bg-white"
              >
                {[2024, 2025, 2026, 2027].map((ano) => (
                  <option key={ano} value={ano}>{ano}</option>
                ))}
              </select>
            </div>
            <button
              onClick={gerarEscala}
              disabled={gerando}
              className="px-6 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors disabled:opacity-50"
            >
              {gerando ? 'Gerando...' : 'Gerar Escala'}
            </button>
          </div>
        </div>

        <div className="grid gap-6">
          {escalas.map((escala) => (
            <div key={escala.id} className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-serif text-stone-900">
                    {meses[escala.mes - 1]} / {escala.ano}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${statusCores[escala.status]}`}>
                    {escala.status.charAt(0).toUpperCase() + escala.status.slice(1)}
                  </span>
                </div>
                <div className="flex gap-2">
                  {escala.status !== 'publicada' && (
                    <button
                      onClick={() => publicarEscala(escala.id)}
                      className="px-4 py-2 text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors"
                    >
                      Publicar
                    </button>
                  )}
                  {escala.status !== 'publicada' && (
                    <button
                      onClick={() => excluirEscala(escala.id)}
                      className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      Excluir
                    </button>
                  )}
                  <a
                    href={`/relatorios/escala?escala_id=${escala.id}`}
                    target="_blank"
                    className="px-4 py-2 text-sm text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
                  >
                    PDF
                  </a>
                </div>
              </div>
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-sm text-stone-500 border-b border-stone-200">
                        <th className="pb-3 font-medium">Data</th>
                        <th className="pb-3 font-medium">Turno</th>
                        <th className="pb-3 font-medium">Cuidador</th>
                        <th className="pb-3 font-medium">Bloco</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {escala.plantoes?.slice(0, 10).map((plantao) => (
                        <tr key={plantao.id} className="text-sm">
                          <td className="py-3 text-stone-600">
                            {parseISO(plantao.inicio).format('dd/MM', { locale: ptBR })}
                          </td>
                          <td className="py-3 text-stone-600">
                            {parseISO(plantao.inicio).format('HH:mm')} - {parseISO(plantao.fim).format('HH:mm')}
                          </td>
                          <td className="py-3 font-medium text-stone-800">
                            {plantao.cuidador?.user?.name || '—'}
                          </td>
                          <td className="py-3 text-stone-600">{plantao.bloco_horas}h</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {escala.plantoes?.length > 10 && (
                    <p className="mt-3 text-sm text-stone-500">
                      Mostrando 10 de {escala.plantoes.length} plantões
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}

          {escalas.length === 0 && (
            <div className="text-center py-12">
              <p className="text-stone-500">Nenhuma escala encontrada. Gere uma nova escala acima.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}