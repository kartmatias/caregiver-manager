import { router } from '@inertiajs/react';
import { Head } from '@inertiajs/react';

interface Props {
  troca: {
    id: number;
    status: string;
    motivo: string | null;
    plantaoOrigem: {
      cuidador: { user: { name: string } };
      inicio: string;
      fim: string;
    };
    plantaoDestino: {
      cuidador: { user: { name: string } };
      inicio: string;
      fim: string;
    };
    solicitante: { name: string };
  };
}

export default function Show({ troca }: Props) {
  const aceitar = () => router.post(`/trocas/${troca.id}/aceitar`);
  const aprovar = () => router.post(`/trocas/${troca.id}/aprovar`);
  const rejeitar = () => router.post(`/trocas/${troca.id}/rejeitar`, { motivo: '' });

  const podeAceitar = troca.status === 'pendente_cuidador';
  const podeAprovar = troca.status === 'pendente_aprovacao';
  const estaPendente = ['pendente_cuidador', 'pendente_aprovacao'].includes(troca.status);

  return (
    <>
      <Head title="Detalhes da Troca" />
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="text-2xl font-serif text-stone-900 mb-6">Troca de Plantão</h1>

        <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 space-y-6">
          <div>
            <p className="text-sm text-stone-500">Status</p>
            <span className={`inline-block px-3 py-1 rounded-full text-sm ${
              troca.status === 'aprovada' ? 'bg-emerald-100 text-emerald-700' :
              troca.status === 'rejeitada' ? 'bg-red-100 text-red-700' :
              'bg-amber-100 text-amber-700'
            }`}>
              {troca.status.replace('_', ' ')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-stone-50 rounded-lg p-4">
              <p className="text-sm text-stone-500 mb-2">Origem</p>
              <p className="font-medium text-stone-900">{troca.plantaoOrigem.cuidador.user.name}</p>
              <p className="text-sm text-stone-600">{new Date(troca.plantaoOrigem.inicio).toLocaleString('pt-BR')}</p>
              <p className="text-sm text-stone-600">{new Date(troca.plantaoOrigem.fim).toLocaleString('pt-BR')}</p>
            </div>

            <div className="bg-stone-50 rounded-lg p-4">
              <p className="text-sm text-stone-500 mb-2">Destino</p>
              <p className="font-medium text-stone-900">{troca.plantaoDestino.cuidador.user.name}</p>
              <p className="text-sm text-stone-600">{new Date(troca.plantaoDestino.inicio).toLocaleString('pt-BR')}</p>
              <p className="text-sm text-stone-600">{new Date(troca.plantaoDestino.fim).toLocaleString('pt-BR')}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-stone-500">Solicitante</p>
            <p className="text-stone-900">{troca.solicitante.name}</p>
          </div>

          {troca.motivo && (
            <div>
              <p className="text-sm text-stone-500">Motivo da rejeição</p>
              <p className="text-stone-900">{troca.motivo}</p>
            </div>
          )}

          {estaPendente && (
            <div className="flex gap-2 pt-4 border-t border-stone-200">
              {podeAceitar && (
                <button
                  onClick={aceitar}
                  className="flex-1 bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  Aceitar
                </button>
              )}
              {podeAprovar && (
                <button
                  onClick={aprovar}
                  className="flex-1 bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  Aprovar
                </button>
              )}
              <button
                onClick={rejeitar}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
              >
                Rejeitar
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}