import { useForm } from '@inertiajs/react';
import { Head } from '@inertiajs/react';

interface Props {
  cuidadores: Array<{
    id: number;
    user: { name: string };
  }>;
}

export default function Create({ cuidadores }: Props) {
  const { data, setData, post, errors } = useForm({
    mes: new Date().getMonth() + 1,
    ano: new Date().getFullYear(),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/escalas');
  };

  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  return (
    <>
      <Head title="Nova Escala" />
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="text-2xl font-serif text-stone-900 mb-6">Gerar Nova Escala</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Mês</label>
                <select
                  value={data.mes}
                  onChange={(e) => setData('mes', parseInt(e.target.value))}
                  className="w-full rounded-lg border-stone-300 shadow-sm focus:border-stone-500 focus:ring-stone-500"
                >
                  {meses.map((nome, idx) => (
                    <option key={idx + 1} value={idx + 1}>{nome}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Ano</label>
                <select
                  value={data.ano}
                  onChange={(e) => setData('ano', parseInt(e.target.value))}
                  className="w-full rounded-lg border-stone-300 shadow-sm focus:border-stone-500 focus:ring-stone-500"
                >
                  {[2024, 2025, 2026, 2027].map((ano) => (
                    <option key={ano} value={ano}>{ano}</option>
                  ))}
                </select>
              </div>
            </div>

            <p className="text-sm text-stone-500 mt-4">
              O sistema ira gerar automaticamente uma escala equilibrada para {meses[data.mes - 1]} de {data.ano}.
            </p>

            {errors.mes && <p className="text-red-600 text-sm mt-2">{errors.mes}</p>}
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-stone-900 text-white py-2 px-4 rounded-lg hover:bg-stone-800 transition-colors"
            >
              Gerar Escala
            </button>
            <a
              href="/escalas"
              className="flex-1 bg-stone-100 text-stone-700 py-2 px-4 rounded-lg hover:bg-stone-200 transition-colors text-center"
            >
              Cancelar
            </a>
          </div>
        </form>
      </div>
    </>
  );
}