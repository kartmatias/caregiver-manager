import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';

interface Props {
  registro: {
    id: number;
    mes: number;
    ano: number;
    horas_diurnas: number;
    horas_noturnas: number;
    horas_fim_semana: number;
    valor_total: number;
    cuidador: {
      user: { name: string };
    };
  };
}

const meses = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export default function Show({ registro }: Props) {
  const valorHoraDiurna = 35;
  const valorHoraNoturna = 45;
  const valorHoraFimSemana = 50;

  return (
    <>
      <Head title={`Financeiro - ${meses[registro.mes - 1]}/${registro.ano}`} />
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="text-2xl font-serif text-stone-900 mb-6">
          Financeiro - {meses[registro.mes - 1]}/{registro.ano}
        </h1>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 space-y-4">
          <div>
            <p className="text-sm text-stone-500">Cuidador</p>
            <p className="text-lg font-medium text-stone-900">{registro.cuidador.user.name}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-stone-50 rounded-lg p-4">
              <p className="text-sm text-stone-500">Horas Diurnas</p>
              <p className="text-xl font-semibold text-stone-900">{registro.horas_diurnas}h</p>
              <p className="text-xs text-stone-500">R$ {valorHoraDiurna}/h</p>
            </div>

            <div className="bg-stone-50 rounded-lg p-4">
              <p className="text-sm text-stone-500">Horas Noturnas</p>
              <p className="text-xl font-semibold text-stone-900">{registro.horas_noturnas}h</p>
              <p className="text-xs text-stone-500">R$ {valorHoraNoturna}/h</p>
            </div>

            <div className="bg-stone-50 rounded-lg p-4">
              <p className="text-sm text-stone-500">Fim de Semana</p>
              <p className="text-xl font-semibold text-stone-900">{registro.horas_fim_semana}h</p>
              <p className="text-xs text-stone-500">R$ {valorHoraFimSemana}/h</p>
            </div>
          </div>

          <div className="border-t border-stone-200 pt-4">
            <p className="text-sm text-stone-500">Total</p>
            <p className="text-3xl font-serif text-emerald-600">
              R$ {registro.valor_total.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href="/financeiro"
            className="bg-stone-100 text-stone-700 py-2 px-4 rounded-lg hover:bg-stone-200 transition-colors"
          >
            Voltar
          </Link>
        </div>
      </div>
    </>
  );
}