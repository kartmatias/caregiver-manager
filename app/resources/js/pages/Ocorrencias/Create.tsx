import { useForm } from '@inertiajs/react';
import { Head } from '@inertiajs/react';

interface Props {
  plantoes: Array<{
    id: number;
    inicio: string;
    fim: string;
    cuidador: { user: { name: string } };
    escala: { mes: number; ano: number };
  }>;
}

export default function Create({ plantoes }: Props) {
  const { data, setData, post, errors } = useForm({
    plantao_id: '',
    tipo: '',
    descricao: '',
    anexos: [] as File[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/ocorrencias', {
      forceFormData: true,
    });
  };

  const tipos = [
    'Queda',
    'Agressão',
    'Desmaio',
    'Dor',
    'Febre',
    'Medicação',
    'Alimentação',
    'Higiene',
    'Outro',
  ];

  return (
    <>
      <Head title="Nova Ocorrência" />
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="text-2xl font-serif text-stone-900 mb-6">Registrar Ocorrência</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Plantão</label>
              <select
                value={data.plantao_id}
                onChange={(e) => setData('plantao_id', e.target.value)}
                className="w-full rounded-lg border-stone-300 shadow-sm focus:border-stone-500 focus:ring-stone-500"
                required
              >
                <option value="">Selecione...</option>
                {plantoes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.cuidador.user.name} - {p.escala.mes}/{p.escala.ano}
                  </option>
                ))}
              </select>
              {errors.plantao_id && <p className="text-red-600 text-sm mt-1">{errors.plantao_id}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Tipo</label>
              <select
                value={data.tipo}
                onChange={(e) => setData('tipo', e.target.value)}
                className="w-full rounded-lg border-stone-300 shadow-sm focus:border-stone-500 focus:ring-stone-500"
                required
              >
                <option value="">Selecione...</option>
                {tipos.map((tipo) => (
                  <option key={tipo} value={tipo}>{tipo}</option>
                ))}
              </select>
              {errors.tipo && <p className="text-red-600 text-sm mt-1">{errors.tipo}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Descrição</label>
              <textarea
                value={data.descricao}
                onChange={(e) => setData('descricao', e.target.value)}
                rows={4}
                className="w-full rounded-lg border-stone-300 shadow-sm focus:border-stone-500 focus:ring-stone-500"
                required
              />
              {errors.descricao && <p className="text-red-600 text-sm mt-1">{errors.descricao}</p>}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-stone-900 text-white py-2 px-4 rounded-lg hover:bg-stone-800 transition-colors"
            >
              Registrar
            </button>
            <a
              href="/ocorrencias"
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