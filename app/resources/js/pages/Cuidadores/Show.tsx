import { Link } from '@inertiajs/react';
import { Head } from '@inertiajs/react';

interface Props {
  cuidador: {
    id: number;
    ativo: boolean;
    user: {
      name: string;
      email: string;
      phone: string | null;
    };
    plantoes: Array<{
      id: number;
      inicio: string;
      fim: string;
      escala: { mes: number; ano: number };
    }>;
    indisponibilidades: Array<{
      id: number;
      inicio: string;
      fim: string;
      motivo: string;
    }>;
  };
}

export default function Show({ cuidador }: Props) {
  return (
    <>
      <Head title={cuidador.user.name} />
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-serif text-stone-900">{cuidador.user.name}</h1>
          <span className={`px-3 py-1 rounded-full text-sm ${cuidador.ativo ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
            {cuidador.ativo ? 'Ativo' : 'Inativo'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
            <h2 className="text-lg font-medium text-stone-900 mb-4">Dados Pessoais</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm text-stone-500">E-mail</dt>
                <dd className="text-stone-900">{cuidador.user.email}</dd>
              </div>
              <div>
                <dt className="text-sm text-stone-500">Telefone</dt>
                <dd className="text-stone-900">{cuidador.user.phone || '-'}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
            <h2 className="text-lg font-medium text-stone-900 mb-4">Ações</h2>
            <div className="space-y-2">
              <Link
                href={`/cuidadores/${cuidador.id}/editar`}
                className="block w-full text-center bg-stone-100 text-stone-700 py-2 px-4 rounded-lg hover:bg-stone-200 transition-colors"
              >
                Editar
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-xl shadow-sm border border-stone-200 p-6">
          <h2 className="text-lg font-medium text-stone-900 mb-4">Plantões Recentes</h2>
          {cuidador.plantoes.length > 0 ? (
            <table className="w-full">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  <th className="text-left py-2 px-3 text-sm font-medium text-stone-600">Período</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-stone-600">Início</th>
                  <th className="text-left py-2 px-3 text-sm font-medium text-stone-600">Fim</th>
                </tr>
              </thead>
              <tbody>
                {cuidador.plantoes.slice(0, 10).map((p) => (
                  <tr key={p.id} className="border-b border-stone-100">
                    <td className="py-2 px-3 text-stone-900">{p.escala.mes}/{p.escala.ano}</td>
                    <td className="py-2 px-3 text-stone-600">{new Date(p.inicio).toLocaleString('pt-BR')}</td>
                    <td className="py-2 px-3 text-stone-600">{new Date(p.fim).toLocaleString('pt-BR')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-stone-500">Nenhum plantão registrado</p>
          )}
        </div>

        <div className="mt-6 bg-white rounded-xl shadow-sm border border-stone-200 p-6">
          <h2 className="text-lg font-medium text-stone-900 mb-4">Indisponibilidades</h2>
          {cuidador.indisponibilidades.length > 0 ? (
            <ul className="space-y-2">
              {cuidador.indisponibilidades.map((ind) => (
                <li key={ind.id} className="flex justify-between text-stone-600">
                  <span>{new Date(ind.inicio).toLocaleDateString('pt-BR')} - {new Date(ind.fim).toLocaleDateString('pt-BR')}</span>
                  <span className="text-stone-500">{ind.motivo}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-stone-500">Nenhuma indisponibilidade registrada</p>
          )}
        </div>
      </div>
    </>
  );
}