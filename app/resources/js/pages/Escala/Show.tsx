import { Link, router } from '@inertiajs/react';
import { Head } from '@inertiajs/react';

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
      troca?: { id: number; status: string };
    }>;
  };
}

const meses = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export default function Show({ escala }: Props) {
  const publicar = () => {
    router.post(`/escalas/${escala.id}/publicar`);
  };

  const diasDoMes = new Date(escala.ano, escala.mes, 0).getDate();

  const getPlantacaoDia = (dia: number) => {
    const data = new Date(escala.ano, escala.mes - 1, dia);
    return escala.plantoes.filter(p => {
      const inicio = new Date(p.inicio);
      const fim = new Date(p.fim);
      return data >= inicio && data < fim;
    });
  };

  return (
    <>
      <Head title={`Escala - ${meses[escala.mes - 1]}/${escala.ano}`} />
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-serif text-stone-900">
              Escala de {meses[escala.mes - 1]}/{escala.ano}
            </h1>
            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
              escala.status === 'publicada' ? 'bg-emerald-100 text-emerald-700' :
              escala.status === 'revisao' ? 'bg-amber-100 text-amber-700' :
              'bg-stone-100 text-stone-700'
            }`}>
              {escala.status}
            </span>
          </div>
          <div className="flex gap-2">
            {escala.status !== 'publicada' && (
              <Link
                href={`/escalas/${escala.id}/editar`}
                className="bg-stone-100 text-stone-700 py-2 px-4 rounded-lg hover:bg-stone-200 transition-colors"
              >
                Editar
              </Link>
            )}
            {escala.status === 'rascunho' && (
              <button
                onClick={publicar}
                className="bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Publicar
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-stone-600 w-20">Dia</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-stone-600">06:00 - 18:00</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-stone-600">18:00 - 06:00</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: diasDoMes }, (_, i) => i + 1).map((dia) => {
                  const plantoes = getPlantacaoDia(dia);
                  const diurno = plantoes.find(p => {
                    const inicio = new Date(p.inicio);
                    return inicio.getHours() >= 6 && inicio.getHours() < 18;
                  });
                  const noturno = plantoes.find(p => {
                    const inicio = new Date(p.inicio);
                    return inicio.getHours() >= 18 || inicio.getHours() < 6;
                  });

                  return (
                    <tr key={dia} className="border-b border-stone-100 hover:bg-stone-50">
                      <td className="py-2 px-4 text-stone-900 font-medium">{dia}</td>
                      <td className="py-2 px-4">
                        {diurno ? (
                          <span className="text-stone-900">{diurno.cuidador.user.name}</span>
                        ) : (
                          <span className="text-red-500">⚠️ Falta</span>
                        )}
                      </td>
                      <td className="py-2 px-4">
                        {noturno ? (
                          <span className="text-stone-900">{noturno.cuidador.user.name}</span>
                        ) : (
                          <span className="text-red-500">⚠️ Falta</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <a
            href="/escalas"
            className="bg-stone-100 text-stone-700 py-2 px-4 rounded-lg hover:bg-stone-200 transition-colors"
          >
            Voltar
          </a>
        </div>
      </div>
    </>
  );
}