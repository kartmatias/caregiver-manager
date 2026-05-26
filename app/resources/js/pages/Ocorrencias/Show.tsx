import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';

interface Props {
  ocorrencia: {
    id: number;
    tipo: string;
    descricao: string;
    horario: string;
    responsavel: { name: string };
    plantao: {
      cuidador: { user: { name: string } };
      escala: { mes: number; ano: number };
    };
    anexos: Array<{
      id: number;
      caminho_arquivo: string;
    }>;
  };
}

export default function Show({ ocorrencia }: Props) {
  return (
    <>
      <Head title={`Ocorrência - ${ocorrencia.tipo}`} />
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="text-2xl font-serif text-stone-900 mb-6">{ocorrencia.tipo}</h1>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 space-y-4">
          <div>
            <p className="text-sm text-stone-500">Data/Hora</p>
            <p className="text-stone-900">{new Date(ocorrencia.horario).toLocaleString('pt-BR')}</p>
          </div>

          <div>
            <p className="text-sm text-stone-500">Plantão</p>
            <p className="text-stone-900">{ocorrencia.plantao.cuidador.user.name}</p>
            <p className="text-sm text-stone-500">{ocorrencia.plantao.escala.mes}/{ocorrencia.plantao.escala.ano}</p>
          </div>

          <div>
            <p className="text-sm text-stone-500">Responsável</p>
            <p className="text-stone-900">{ocorrencia.responsavel.name}</p>
          </div>

          <div>
            <p className="text-sm text-stone-500">Descrição</p>
            <p className="text-stone-900 whitespace-pre-wrap">{ocorrencia.descricao}</p>
          </div>

          {ocorrencia.anexos.length > 0 && (
            <div>
              <p className="text-sm text-stone-500 mb-2">Anexos</p>
              <div className="grid grid-cols-3 gap-2">
                {ocorrencia.anexos.map((anexo) => (
                  <img
                    key={anexo.id}
                    src={`/storage/${anexo.caminho_arquivo}`}
                    alt="Anexo"
                    className="rounded-lg border border-stone-200"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            href="/ocorrencias"
            className="bg-stone-100 text-stone-700 py-2 px-4 rounded-lg hover:bg-stone-200 transition-colors"
          >
            Voltar
          </Link>
        </div>
      </div>
    </>
  );
}