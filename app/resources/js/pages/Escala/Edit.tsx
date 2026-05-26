import { useForm } from '@inertiajs/react';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

interface Props {
  escala: {
    id: number;
    mes: number;
    ano: number;
    status: string;
    plantoes: Array<{
      id: number;
      inicio: string;
      fim: string;
      bloco_horas: number;
      cuidador: { id: number; user: { name: string } };
    }>;
  };
  cuidadores: Array<{
    id: number;
    user: { name: string };
  }>;
}

export default function Edit({ escala, cuidadores }: Props) {
  const { put, errors } = useForm();
  const [plantoes, setPlantoes] = useState(escala.plantoes);
  const [status, setStatus] = useState(escala.status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(`/escalas/${escala.id}`);
  };

  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const atualizarCuidador = (plantaoId: number, cuidadorId: number) => {
    setPlantoes(plantoes.map(p =>
      p.id === plantaoId ? { ...p, cuidador: { id: cuidadorId, user: cuidadores.find(c => c.id === cuidadorId)?.user || p.cuidador.user } } : p
    ));
  };

  return (
    <>
      <Head title={`Editar Escala - ${meses[escala.mes - 1]}/${escala.ano}`} />
      <div className="max-w-6xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-serif text-stone-900">
            Escala de {meses[escala.mes - 1]}/{escala.ano}
          </h1>
          <span className={`px-3 py-1 rounded-full text-sm ${
            escala.status === 'publicada' ? 'bg-emerald-100 text-emerald-700' :
            escala.status === 'revisao' ? 'bg-amber-100 text-amber-700' :
            'bg-stone-100 text-stone-700'
          }`}>
            {escala.status}
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-stone-600">Início</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-stone-600">Fim</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-stone-600">Bloco</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-stone-600">Cuidador</th>
                </tr>
              </thead>
              <tbody>
                {plantoes.map((plantao) => (
                  <tr key={plantao.id} className="border-b border-stone-100">
                    <td className="py-3 px-4 text-stone-900">
                      {new Date(plantao.inicio).toLocaleString('pt-BR')}
                    </td>
                    <td className="py-3 px-4 text-stone-900">
                      {new Date(plantao.fim).toLocaleString('pt-BR')}
                    </td>
                    <td className="py-3 px-4 text-stone-600">{plantao.bloco_horas}h</td>
                    <td className="py-3 px-4">
                      {escala.status !== 'publicada' ? (
                        <select
                          value={plantao.cuidador.id}
                          onChange={(e) => atualizarCuidador(plantao.id, parseInt(e.target.value))}
                          className="rounded border-stone-300 text-sm"
                        >
                          {cuidadores.map((c) => (
                            <option key={c.id} value={c.id}>{c.user.name}</option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-stone-900">{plantao.cuidador.user.name}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {escala.status !== 'publicada' && (
            <div className="mt-4 flex gap-3">
              <button
                type="submit"
                className="bg-stone-900 text-white py-2 px-4 rounded-lg hover:bg-stone-800 transition-colors"
              >
                Salvar Alterações
              </button>
              <a
                href={`/escalas/${escala.id}`}
                className="bg-stone-100 text-stone-700 py-2 px-4 rounded-lg hover:bg-stone-200 transition-colors"
              >
                Cancelar
              </a>
            </div>
          )}
        </form>
      </div>
    </>
  );
}