import { Link } from '@inertiajs/react';
import { Head } from '@inertiajs/react';

interface Props {
  auth: {
    user: {
      name: string;
      role: string;
    };
  };
  estatisticas: {
    totalCuidadores: number;
    cuidadoresAtivos: number;
    escalasPublicadas: number;
    ocorrenciasMes: number;
  };
}

export default function Dashboard({ auth, estatisticas }: Props) {
  const menuItens = [
    { nome: 'Escalas', href: '/escalas', icone: '📅', desc: 'Gerenciar escalas mensais' },
    { nome: 'Cuidadores', href: '/cuidadores', icone: '👥', desc: 'Equipe de cuidadores' },
    { nome: 'Ocorrências', href: '/ocorrencias', icone: '⚠️', desc: 'Registro de incidentes' },
    { nome: 'Financeiro', href: '/financeiro', icone: '💰', desc: 'Horas e pagamentos' },
  ];

  return (
    <>
      <Head title="Dashboard" />
      <div className="min-h-screen bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-serif text-stone-900 tracking-tight">
              Olá, {auth.user.name}
            </h1>
            <p className="mt-1 text-stone-500 font-light">
              Bem-vindo ao sistema de gerenciamento de cuidadores
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
              <p className="text-sm text-stone-500 mb-1">Total Cuidadores</p>
              <p className="text-3xl font-serif text-stone-900">{estatisticas.totalCuidadores}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
              <p className="text-sm text-stone-500 mb-1">Ativos</p>
              <p className="text-3xl font-serif text-emerald-600">{estatisticas.cuidadoresAtivos}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
              <p className="text-sm text-stone-500 mb-1">Escalas Publicadas</p>
              <p className="text-3xl font-serif text-stone-900">{estatisticas.escalasPublicadas}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
              <p className="text-sm text-stone-500 mb-1">Ocorrências (mês)</p>
              <p className="text-3xl font-serif text-amber-600">{estatisticas.ocorrenciasMes}</p>
            </div>
          </div>

          <h2 className="text-xl font-serif text-stone-800 mb-4">Acesso Rápido</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {menuItens.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group bg-white rounded-xl shadow-sm border border-stone-200 p-6 hover:shadow-md hover:border-stone-300 transition-all"
              >
                <span className="text-2xl mb-3 block">{item.icone}</span>
                <h3 className="font-medium text-stone-900 group-hover:text-stone-700">
                  {item.nome}
                </h3>
                <p className="text-sm text-stone-500 mt-1">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}