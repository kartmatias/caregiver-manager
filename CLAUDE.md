# CLAUDE.md — Caregiver Schedule Manager

## Visão Geral do Projeto

Solução web/mobile-first para gerenciamento de escalas de cuidadores de idosos.
Stack: **Laravel 11+ (Monolito) + MySQL 8.0 + React (Inertia.js) + Tailwind CSS**.

---

## Estrutura do Projeto

O projeto foi inicializado via `laravel new app` com as seguintes opções:

- **Autenticação:** Laravel Breeze (React + Inertia.js)
- **Testes:** Pest com code coverage
- **Frontend:** React (boilerplate padrão do Breeze)
- **Diretório raiz:** `./app`

---

## Stack Técnica

| Camada | Tecnologia |
|---|---|
| Backend | Laravel 11+, PHP 8.2+ |
| Frontend | React (Inertia.js), Tailwind CSS, Alpine.js |
| Banco de Dados | MySQL 8.0+ |
| Autenticação | Laravel Breeze (sessões) + BCrypt |
| Testes | Pest PHP + code coverage |
| PDF | `barryvdh/laravel-dompdf` |
| Storage | Laravel Storage local (`storage/app/public`) |
| Notificações | SMTP (e-mail) + HTTP API (WhatsApp externo) |
| Geolocalização | MySQL `ST_Distance_Sphere` |
| Deploy | Hostinger (Shared/VPS) via Git |

---

## Regras de Negócio Críticas

Estas regras devem ser respeitadas em **todo o código gerado**:

1. **Cobertura contínua:** sempre exatamente 1 cuidador ativo por plantão. Nunca pode haver lacuna.
2. **Blocos válidos:** apenas `24h`, `48h`, `72h` e `96h`.
3. **Horário padrão de troca:** `18:00` (imutável).
4. **Divisão do dia:** Diurno `06:00–18:00` / Noturno `18:00–06:00`.
5. **Folga mínima:** 24h após o término de qualquer bloco trabalhado.
6. **Mínimo operacional:** 6 cuidadores (base atual: 7).
7. **Equilíbrio de alocação:** priorizar cuidador com menor saldo de horas e menor saldo de noites no período.
8. **Indisponibilidade bloqueia alocação** automaticamente.
9. **Troca aprovada** → atualiza `plantoes` + recalcula `financeiro_mensal` do mês.
10. **Geolocalização:** validar distância com `ST_Distance_Sphere` usando coordenadas da residência cadastrada.

---

## Perfis de Usuário e Permissões

| Role (ENUM) | Permissões-chave |
|---|---|
| `admin` | CRUD completo, aprovar trocas, visualizar tudo |
| `familiar` | Visualizar escala, aprovar trocas, publicar rascunho, registrar indisponibilidades |
| `cuidador` | Ver própria escala, solicitar/aceitar trocas, check-in/out, registrar ocorrências |

---

## Modelo de Dados (MySQL)

Migrations a criar em ordem (respeitando FKs):

1. `users` — padrão Laravel + campos `phone`, `role ENUM('admin','familiar','cuidador')`, `status ENUM('ativo','inativo')`
2. `cuidadores` — `user_id FK`, `ativo TINYINT(1)`
3. `escalas` — `mes TINYINT`, `ano SMALLINT`, `status ENUM('rascunho','revisao','publicada')`
4. `plantoes` — `escala_id FK`, `cuidador_id FK`, `inicio DATETIME`, `fim DATETIME`, `bloco_horas INT`
5. `indisponibilidades` — `cuidador_id FK`, `inicio DATETIME`, `fim DATETIME`, `motivo VARCHAR(255)`
6. `trocas_escala` — `plantao_origem_id FK`, `plantao_destino_id FK`, `solicitante_id FK`, `status ENUM('pendente_cuidador','pendente_aprovacao','aprovada','rejeitada')`
7. `registros_presenca` — `plantao_id FK`, `tipo ENUM('checkin','checkout')`, `data_hora DATETIME`, `latitude DECIMAL(10,8)`, `longitude DECIMAL(11,8)`, `justificativa TEXT NULL`
8. `ocorrencias` — `plantao_id FK`, `horario DATETIME`, `tipo VARCHAR(100)`, `descricao TEXT`, `responsavel_id FK`
9. `anexo_ocorrencias` — `ocorrencia_id FK`, `caminho_arquivo VARCHAR(255)`
10. `financeiro_mensal` — `cuidador_id FK`, `mes`, `ano`, `horas_diurnas`, `horas_noturnas`, `horas_fim_semana`, `valor_total DECIMAL(10,2)` + `UNIQUE(cuidador_id, mes, ano)`

---

## Requisitos Funcionais (RF)

| ID | Descrição resumida |
|---|---|
| RF-001 | CRUD de cuidadores vinculados a `users` |
| RF-002 | Interface de configuração de regras (blocos, horários, valores) |
| RF-003 | Algoritmo PHP de geração automática de escala mensal (< 5s) |
| RF-004 | Ajuste manual de plantões antes da publicação |
| RF-005 | Registro e bloqueio de indisponibilidades |
| RF-006 | Fluxo de troca: solicitar → aceitar → aprovar |
| RF-007 | Workflow de estados da escala: `rascunho → revisao → publicada` |
| RF-008 | Visualizações mensal, semanal e diária (mobile-first) |
| RF-009/010 | Check-in/Check-out com GPS (Geolocation API do navegador) |
| RF-011 | Justificativa obrigatória para check-in/out fora do horário ou raio |
| RF-012 | Registro de ocorrências com upload de foto (câmera do celular) |
| RF-013 | Notificações via SMTP e WhatsApp (API HTTP externa) |
| RF-014 | Painel financeiro: horas diurnas, noturnas e adicionais de fim de semana |
| RF-015 | Relatórios PDF gerados via `barryvdh/laravel-dompdf` |

---

## Estrutura de Diretórios Esperada

```
app/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── CuidadorController.php
│   │   │   ├── EscalaController.php
│   │   │   ├── PlantaoController.php
│   │   │   ├── TrocaEscalaController.php
│   │   │   ├── PresencaController.php
│   │   │   ├── OcorrenciaController.php
│   │   │   ├── FinanceiroController.php
│   │   │   └── RelatorioController.php
│   │   └── Middleware/
│   │       └── CheckRole.php
│   ├── Models/
│   │   ├── User.php
│   │   ├── Cuidador.php
│   │   ├── Escala.php
│   │   ├── Plantao.php
│   │   ├── Indisponibilidade.php
│   │   ├── TrocaEscala.php
│   │   ├── RegistroPresenca.php
│   │   ├── Ocorrencia.php
│   │   ├── AnexoOcorrencia.php
│   │   └── FinanceiroMensal.php
│   ├── Services/
│   │   ├── EscalaGeneratorService.php   ← algoritmo principal
│   │   ├── FinanceiroService.php
│   │   ├── GeolocalizacaoService.php
│   │   └── NotificacaoService.php
│   └── Policies/
│       ├── EscalaPolicy.php
│       ├── PlantaoPolicy.php
│       └── TrocaEscalaPolicy.php
├── database/
│   ├── migrations/          ← 10 migrations listadas acima
│   └── seeders/
│       └── DatabaseSeeder.php
├── resources/
│   └── js/
│       ├── Pages/
│       │   ├── Dashboard.jsx
│       │   ├── Escala/
│       │   ├── Cuidadores/
│       │   ├── Ocorrencias/
│       │   └── Financeiro/
│       └── Components/
├── routes/
│   └── web.php
└── tests/
    ├── Feature/
    └── Unit/
        └── EscalaGeneratorTest.php
```

---

## Convenções de Código

- **Idioma do código:** inglês para nomes de variáveis/métodos/classes; português para comentários e mensagens de usuário.
- **Models:** Eloquent com relacionamentos explícitos (`hasMany`, `belongsTo`, `hasOne`).
- **Services:** lógica de negócio fora dos Controllers. Controllers apenas orquestram.
- **Policies:** toda autorização via Laravel Policies + Gates; nunca checar role diretamente no Controller.
- **Testes:** Pest para todos os testes. Feature tests para endpoints HTTP. Unit tests para Services (especialmente `EscalaGeneratorService`).
- **Datas:** usar Carbon em todo o código PHP. Nunca manipular datas com strings brutas.
- **Transações:** operações que envolvem múltiplas tabelas (ex: aprovar troca) devem usar `DB::transaction()`.

---

## Prioridade de Implementação

Implementar nesta ordem:

1. Migrations + Models + Seeders (fixtures de desenvolvimento)
2. Middleware de roles + Policies
3. `EscalaGeneratorService` + testes unitários (núcleo do negócio)
4. Controllers e rotas (RF-001 a RF-008)
5. Frontend React/Inertia (Pages + Components)
6. Check-in/Check-out + Geolocalização (RF-009 a RF-011)
7. Ocorrências + Upload (RF-012)
8. Notificações (RF-013)
9. Financeiro + Relatórios PDF (RF-014 e RF-015)

---

## Comandos Úteis

```bash
# Instalar dependência de PDF
composer require barryvdh/laravel-dompdf

# Criar link simbólico de storage
php artisan storage:link

# Rodar testes com coverage
./vendor/bin/pest --coverage

# Criar migration
php artisan make:migration create_plantoes_table

# Criar model + migration + controller resource
php artisan make:model Plantao -mcr
```

---

## Notas de Infraestrutura

- **Hospedagem:** Hostinger (Shared Advanced ou VPS).
- **Deploy:** Git integrado via hPanel.
- **`.env` de produção** deve configurar `APP_ENV=production`, `APP_DEBUG=false`, conexão MySQL local e credenciais SMTP.
- **PWA:** configurar manifest e service worker para instalabilidade mobile (fora do escopo inicial, mas arquitetura deve suportar).


---

## Notas de execução
 - Fase 5 Concluída: Frontend React/Inertia Pages+Components
 - Todas as páginas criadas: Dashboard, Escalas, Cuidadores, Ocorrências, Financeiro, Trocas, Plantoes
 - Build passa com sucesso
 - Próxima fase: Fase 6 (Check-in/Check-out + Geolocalização)