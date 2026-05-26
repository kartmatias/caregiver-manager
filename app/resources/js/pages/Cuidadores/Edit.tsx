import { useForm } from '@inertiajs/react';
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
  };
}

export default function Edit({ cuidador }: Props) {
  const { data, setData, put, errors } = useForm({
    name: cuidador.user.name,
    email: cuidador.user.email,
    phone: cuidador.user.phone || '',
    ativo: cuidador.ativo,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(`/cuidadores/${cuidador.id}`);
  };

  return (
    <>
      <Head title={`Editar ${cuidador.user.name}`} />
      <div className="max-w-2xl mx-auto py-8 px-4">
        <h1 className="text-2xl font-serif text-stone-900 mb-6">Editar Cuidador</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Nome</label>
              <input
                type="text"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
                className="w-full rounded-lg border-stone-300 shadow-sm focus:border-stone-500 focus:ring-stone-500"
                required
              />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">E-mail</label>
              <input
                type="email"
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
                className="w-full rounded-lg border-stone-300 shadow-sm focus:border-stone-500 focus:ring-stone-500"
                required
              />
              {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Telefone</label>
              <input
                type="tel"
                value={data.phone}
                onChange={(e) => setData('phone', e.target.value)}
                className="w-full rounded-lg border-stone-300 shadow-sm focus:border-stone-500 focus:ring-stone-500"
              />
              {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={data.ativo}
                  onChange={(e) => setData('ativo', e.target.checked)}
                  className="rounded border-stone-300"
                />
                <span className="text-sm font-medium text-stone-700">Ativo</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-stone-900 text-white py-2 px-4 rounded-lg hover:bg-stone-800 transition-colors"
            >
              Salvar
            </button>
            <a
              href={`/cuidadores/${cuidador.id}`}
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