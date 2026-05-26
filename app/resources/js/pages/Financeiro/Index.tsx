import { useState } from 'react';
import { router } from '@inertiajs/react';

interface Cuidador {
  id: number;
  user: { name: string };
}

interface Financeiro {
  id: number;
  cuidador: Cuidador;
  mes: number;
  ano: number;
  horas_diurnas: number;
  horas_noturnas: number;
  horas_fim_semana: number;
  valor_total: number;
}

interface Props {
  financeiros: Financeiro[];
}

const meses = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export default function FinanceiroIndex({ financeiros }: Props) {
  const [mesSelecionado, setMesSelecionado] = useState(new Date().getMonth() + 1);
  const [anoSelecionado, setAnoSelecionado] = useState(new Date().getFullYear());
  const [calculando, setCalculando] = useState(false);

  const calcular = () => {
    setCalculando(true);
    router.post('/financeiro/calcular', { mes: mesSelecionado, ano: anoSelecionado }, {
      onFinish: () => setCalculando(false),
    });
  };

  const totalGeral = financeiros.reduce((acc, f) => acc + Number(f.valor_total), 0);
  const totalHorasDiurnas = financeiros.reduce((acc, f) => acc + Number(f.horas_diurnas), 0);
  const totalHorasNoturnas = financeiros.reduce((acc, f) => acc + Number(f.horas_noturnas), 0);
  const totalHorasFimSemana = financeiros.reduce((acc, f) => acc + Number(f.horas_fim_semana), 0);

  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif text-stone-900 tracking-tight">Financeiro</h1>
            <p className="mt-1 text-stone-500 font-light">Horas trabalhadas e valores a pagar</p>
          </div>
          <div className="flex items-center gap-4">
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
            <button
              onClick={calcular}
              disabled={calculando}
              className="px-6 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors disabled:opacity-50"
            >
              {calculando ? 'Calculando...' : 'Calcular'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
            <p className="text-sm text-stone-500 mb-1">Total Geral</p>
            <p className="text-2xl font-serif text-stone-900">{formatarMoeda(totalGeral)}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
            <p className="text-sm text-stone-500 mb-1">Horas Diurnas</p>
            <p className="text-2xl font-serif text-stone-900">{totalHorasDiurnas}h</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
            <p className="text-sm text-stone-500 mb-1">Horas Noturnas</p>
            <p className="text-2xl font-serif text-stone-900">{totalHorasNoturnas}h</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
            <p className="text-sm text-stone-500 mb-1">Fim de Semana</p>
            <p className="text-2xl font-serif text-stone-900">{totalHorasFimSemana}h</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="p-4 border-b border-stone-200 flex justify-between items-center">
            <h2 className="font-medium text-stone-800">Detalhamento por Cuidador</h2>
            <a
              href={`/relatorios/financeiro?mes=${mesSelecionado}&ano=${anoSelecionado}`}
              target="_blank"
              className="px-4 py-2 text-sm text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
            >
              Exportar PDF
            </a>
          </div>
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-stone-500 border-b border-stone-200 bg-stone-50">
                <th className="px-6 py-3 font-medium">Cuidador</th>
                <th className="px-6 py-3 font-medium">Horas Diurnas</th>
                <th className="px-6 py-3 font-medium">Horas Noturnas</th>
                <th className="px-6 py-3 font-medium">Fim de Semana</th>
                <th className="px-6 py-3 font-medium text-right">Valor Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {financeiros.map((financeiro) => (
                <tr key={financeiro.id} className="hover:bg-stone-50">
                  <td className="px-6 py-4 font-medium text-stone-800">
                    {financeiro.cuidador?.user?.name || '—'}
                  </td>
                  <td className="px-6 py-4 text-stone-600">{Number(financeiro.horas_diurnas).toFixed(1)}h</td>
                  <td className="px-6 py-4 text-stone-600">{Number(financeiro.horas_noturnas).toFixed(1)}h</td>
                  <td className="px-6 py-4 text-stone-600">{Number(financeiro.horas_fim_semana).toFixed(1)}h</td>
                  <td className="px-6 py-4 text-right font-medium text-stone-800">
                    {formatarMoeda(financeiro.valor_total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {financeiros.length === 0 && (
            <div className="text-center py-12">
              <p className="text-stone-500">Nenhum registro financeiro. Calcule primeiro.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}