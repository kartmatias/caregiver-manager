import { useState } from 'react';
import { router } from '@inertiajs/react';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}

interface Cuidador {
  id: number;
  user_id: number;
  ativo: boolean;
  user: User;
}

interface Props {
  cuidadores: Cuidador[];
}

export default function CuidadoresIndex({ cuidadores }: Props) {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [salvando, setSalvando] = useState(false);

  const criarCuidador = (e: React.FormEvent) => {
    e.preventDefault();
    setSalvando(true);
    router.post('/cuidadores', formData, {
      onFinish: () => {
        setSalvando(false);
        setMostrarModal(false);
        setFormData({ name: '', email: '', phone: '' });
      },
    });
  };

  const alternarAtivo = (id: number, ativo: boolean) => {
    router.patch(`/cuidadores/${id}`, { ativo: !ativo });
  };

  const excluirCuidador = (id: number) => {
    if (confirm('Tem certeza que deseja desativar este cuidador?')) {
      router.delete(`/cuidadores/${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif text-stone-900 tracking-tight">Cuidadores</h1>
            <p className="mt-1 text-stone-500 font-light">Gerencie a equipe de cuidadores</p>
          </div>
          <button
            onClick={() => setMostrarModal(true)}
            className="px-6 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors"
          >
            + Novo Cuidador
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cuidadores.map((cuidador) => (
            <div key={cuidador.id} className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center">
                    <span className="text-xl font-medium text-stone-600">
                      {cuidador.user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-stone-900">{cuidador.user.name}</h3>
                    <p className="text-sm text-stone-500">{cuidador.user.email}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  cuidador.ativo
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-stone-100 text-stone-500'
                }`}>
                  {cuidador.ativo ? 'Ativo' : 'Inativo'}
                </span>
              </div>
              {cuidador.user.phone && (
                <p className="mt-3 text-sm text-stone-500 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {cuidador.user.phone}
                </p>
              )}
              <div className="mt-4 flex gap-2 pt-4 border-t border-stone-100">
                <button
                  onClick={() => alternarAtivo(cuidador.id, cuidador.ativo)}
                  className="flex-1 px-3 py-2 text-sm text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  {cuidador.ativo ? 'Desativar' : 'Ativar'}
                </button>
                <button
                  onClick={() => excluirCuidador(cuidador.id)}
                  className="flex-1 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
        </div>

        {cuidadores.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-stone-200">
            <p className="text-stone-500">Nenhum cuidador cadastrado. Adicione o primeiro!</p>
          </div>
        )}
      </div>

      {mostrarModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-serif text-stone-900 mb-4">Novo Cuidador</h2>
            <form onSubmit={criarCuidador} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Nome</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">E-mail</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Telefone</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setMostrarModal(false)}
                  className="flex-1 px-4 py-2 text-stone-600 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvando}
                  className="flex-1 px-4 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors disabled:opacity-50"
                >
                  {salvando ? 'Salvando...' : 'Salvar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}