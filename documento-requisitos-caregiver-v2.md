Abaixo está a nova versão do seu documento de requisitos (V2), totalmente adaptada para a arquitetura **Laravel (Monolito) + MySQL**, convertendo também o modelo conceitual de dados em tipos físicos compatíveis com o banco de dados MySQL.

# Documento de Requisitos — Solução Web/Mobile-first de Gestão de Escala de Cuidadores (V2 - Laravel & MySQL)

## 1. Visão Geral

### 1.1 Objetivo

Desenvolver uma solução web/mobile-first para gerenciamento de escalas de cuidadores de idosos, permitindo:

- Geração automática de escalas;
    
- Distribuição equilibrada de carga horária;
    
- Controle de turnos de dia e noite;
    
- Gestão de trocas de escala;
    
- Controle de presença com geolocalização;
    
- Registro de ocorrências;
    
- Notificações operacionais (E-mail e WhatsApp);
    
- Consolidação financeira;
    
- Emissão de relatórios em PDF.
    

A solução deve garantir cobertura contínua do idoso, sem períodos descobertos, operando de forma enxuta em ambiente de baixo custo.

## 2. Premissas do Negócio

### 2.1 Cobertura

- Sempre deve existir exatamente 1 cuidador responsável pelo idoso.
    
- O idoso nunca pode permanecer desacompanhado.
    
- Cada cuidador pode possuir equipe própria de apoio, sem impacto na escala principal.
    

### 2.2 Escalas permitidas

Os blocos de escala permitidos são:

```Plaintext
24h, 48h, 72h, 96h
```

### 2.3 Horário de troca

A troca padrão de escala ocorre impreterivelmente às **18:00**.

### 2.4 Divisão lógica do dia

- **Dia:** 06:00 às 18:00
    
- **Noite:** 18:00 às 06:00
    

### 2.5 Quantidade mínima de cuidadores

- Mínimo operacional: 6 cuidadores
    
- Base operacional atual: 7 cuidadores
    

### 2.6 Folga mínima

Após qualquer bloco trabalhado:

- Folga mínima obrigatória: **24 horas**
    

### 2.7 Calendário

A solução deve considerar automaticamente meses de 28, 29 (ano bissexto), 30 e 31 dias através das funções nativas de data do PHP (`Carbon`).

## 3. Objetivos da Solução

### 3.1 Objetivos funcionais

A solução deverá:

- Gerar escalas automáticas via rotinas PHP;
    
- Permitir ajustes manuais por interface responsiva;
    
- Permitir trocas entre cuidadores com workflow de aprovação;
    
- Equilibrar horas trabalhadas e períodos de dia/noite;
    
- Registrar presença (Check-in/Check-out) validando coordenadas GPS;
    
- Registrar ocorrências com uploads de fotos diretamente para o servidor;
    
- Apoiar cálculo financeiro e emitir relatórios PDF diretamente pelo backend.
    

## 4. Perfis de Usuário

### 4.1 Administrador

- Gerenciar cuidadores, escalas, regras financeiras e indisponibilidades;
    
- Aprovar trocas de escala;
    
- Visualizar relatórios e ocorrências gerais.
    

### 4.2 Familiar Responsável

- Visualizar escala completa e aprovar/publicar rascunhos;
    
- Aprovar trocas de escala;
    
- Registrar indisponibilidades e visualizar ocorrências/relatórios.
    

### 4.3 Cuidador

- Visualizar escala completa e sua própria carga horária;
    
- Solicitar e aceitar trocas de escala;
    
- Realizar check-in/check-out (com captura de geolocalização do navegador);
    
- Registrar ocorrências e receber notificações.
    

## 5. Requisitos Funcionais

- **RF-001 — Cadastro de Cuidadores:** CRUD completo de cuidadores e dados de contato associados a um usuário do sistema.
    
- **RF-002 — Configuração de Escala:** Interface para parametrização das regras de negócio (horários, blocos, folgas, valores de horas).
    
- **RF-003 — Geração Automática de Escala:** Algoritmo em PHP executado no backend que preenche o mês respeitando cobertura, folgas e equilíbrio de horas.
    
- **RF-004 — Ajuste Manual da Escala:** Permitir arrastar ou reatribuir um plantão gerado antes de sua publicação oficial.
    
- **RF-005 — Controle de Indisponibilidade:** Registro de datas onde o cuidador não pode trabalhar, forçando o algoritmo a buscar um substituto.
    
- **RF-006 — Troca de Escala:** Fluxo digital onde Cuidador A solicita, Cuidador B aceita e o Admin/Familiar aprova.
    
- **RF-007 — Workflow da Escala:** Estados: `Rascunho`, `Revisão` e `Publicada`.
    
- **RF-008 — Visualização da Escala:** Visões mensais, semanais e diárias otimizadas para telas de smartphones.
    
- **RF-009 e RF-010 — Check-in / Check-out:** Captura das coordenadas geográficas e carimbo de data/hora no clique do botão.
    
- **RF-011 — Justificativas:** Campo obrigatório caso o check-in/out ocorra fora do horário ou fora do raio geográfico estipulado.
    
- **RF-012 — Registro de Ocorrências:** Formulário com texto e campo de anexo (foto tirada do celular).
    
- **RF-013 — Notificações:** Envio via e-mail (SMTP integrado) e alertas via WhatsApp (usando chamadas HTTP para API de integração externa).
    
- **RF-014 — Controle Financeiro:** Painel que calcula o valor devido somando horas diurnas, noturnas e adicionais de final de semana.
    
- **RF-015 — Relatórios PDF:** Download de documentos formatados gerados diretamente pelo servidor PHP.
    

## 6. Requisitos Não Funcionais

- **RNF-001 e RNF-002 — Mobile-first & Responsividade:** Interface construída com Blade, Tailwind CSS e Alpine.js, focada na usabilidade de um web app móvel instalável (PWA).
    
- **RNF-003 — Disponibilidade:** Mínima de 99,5% (garantida pela infraestrutura de servidores da Hostinger escolhida).
    
- **RNF-004 — Segurança:** Autenticação nativa do Laravel (Sessões/Breeze), senhas criptografadas com `BCrypt` e controle de permissões por perfis (ACL).
    
- **RNF-005 — Performance:** O algoritmo de geração da escala deve rodar no PHP em menos de 5 segundos devido ao tamanho controlado da base (7 cuidadores).
    
- **RNF-006 — Escalabilidade:** Banco estruturado no MySQL permitindo futura separação por chaves de `idoso_id` ou inquilinos (_Multi-tenant_).
    
- **RNF-007 — Auditoria:** Registro de logs de ações críticas (criação de escalas, trocas e alterações de plantão).
    
- **RNF-008 — Upload de anexos:** Upload de arquivos diretamente para o sistema de arquivos local (`storage/app/public`), utilizando links simbólicos para acesso público seguro.
    

## 7. Regras de Negócio

- **RN-001 — Cobertura obrigatória:** Proibido lacunas de horários na escala publicada.
    
- **RN-002 — Exclusividade:** Apenas 1 cuidador ativo por plantão principal.
    
- **RN-003 — Blocos válidos:** Restringir inputs de escala aos blocos de 24h, 48h, 72h ou 96h.
    
- **RN-004 — Folga mínima:** O sistema impede que o mesmo cuidador seja escalado em plantões com intervalo menor que 24h do término do seu último plantão.
    
- **RN-005 e RN-006 — Equilíbrio:** O algoritmo prioriza na fila de alocação o cuidador com menor saldo de horas e menor saldo de noites trabalhadas no período.
    
- **RN-007 — Indisponibilidade:** Bloquear a alocação do cuidador nas datas e turnos sinalizados.
    
- **RN-008 e RN-009 — Troca de escala:** Uma troca aprovada altera os registros da tabela de plantões e dispara automaticamente o gatilho de recálculo financeiro do mês corrente.
    
- **RN-010 — Geolocalização:** O sistema calculará a distância entre as coordenadas do check-in e a coordenada cadastrada da residência usando funções de distância matemática do MySQL (`ST_Distance_Sphere`).
    

## 8. Modelo de Dados Físico (MySQL)

Abaixo está o mapeamento das entidades do modelo conceitual convertido para tipos de campos e relacionamentos nativos do **MySQL**, prontos para serem estruturados via _Laravel Migrations_:

SQL

```
-- Tabela de Usuários (Padrão do Laravel)
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    role ENUM('admin', 'familiar', 'cuidador') NOT NULL,
    status ENUM('ativo', 'inativo') DEFAULT 'ativo',
    remember_token VARCHAR(100),
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);

-- Tabela de Cuidadores
CREATE TABLE cuidadores (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    ativo TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela de Escalas
CREATE TABLE escalas (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    mes TINYINT NOT NULL,
    ano SMALLINT NOT NULL,
    status ENUM('rascunho', 'revisao', 'publicada') DEFAULT 'rascunho',
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);

-- Tabela de Plantões (Itens da Escala)
CREATE TABLE plantoes (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    escala_id BIGINT UNSIGNED NOT NULL,
    cuidador_id BIGINT UNSIGNED NOT NULL,
    inicio DATETIME NOT NULL,
    fim DATETIME NOT NULL,
    bloco_horas INT NOT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (escala_id) REFERENCES escalas(id) ON DELETE CASCADE,
    FOREIGN KEY (cuidador_id) REFERENCES cuidadores(id) ON DELETE RESTRICT
);

-- Tabela de Indisponibilidades
CREATE TABLE indisponibilidades (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    cuidador_id BIGINT UNSIGNED NOT NULL,
    inicio DATETIME NOT NULL,
    fim DATETIME NOT NULL,
    motivo VARCHAR(255) NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (cuidador_id) REFERENCES cuidadores(id) ON DELETE CASCADE
);

-- Tabela de Trocas de Escala
CREATE TABLE trocas_escala (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    plantao_origem_id BIGINT UNSIGNED NOT NULL,
    plantao_destino_id BIGINT UNSIGNED NOT NULL,
    solicitante_id BIGINT UNSIGNED NOT NULL,
    status ENUM('pendente_cuidador', 'pendente_aprovacao', 'aprovada', 'rejeitada') DEFAULT 'pendente_cuidador',
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (plantao_origem_id) REFERENCES plantoes(id) ON DELETE CASCADE,
    FOREIGN KEY (plantao_destino_id) REFERENCES plantoes(id) ON DELETE CASCADE,
    FOREIGN KEY (solicitante_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- Tabela de Registros de Presença (Check-in / Check-out unificados para consistência de integridade)
CREATE TABLE registros_presenca (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    plantao_id BIGINT UNSIGNED NOT NULL,
    tipo ENUM('checkin', 'checkout') NOT NULL,
    data_hora DATETIME NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    justificativa TEXT NULL,
    created_at TIMESTAMP NULL,
    FOREIGN KEY (plantao_id) REFERENCES plantoes(id) ON DELETE CASCADE
);

-- Tabela de Ocorrências
CREATE TABLE ocorrencias (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    plantao_id BIGINT UNSIGNED NOT NULL,
    horario DATETIME NOT NULL,
    tipo VARCHAR(100) NOT NULL,
    descricao TEXT NOT NULL,
    responsavel_id BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (plantao_id) REFERENCES plantoes(id) ON DELETE CASCADE,
    FOREIGN KEY (responsavel_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- Tabela de Anexos das Ocorrências
CREATE TABLE anexo_ocorrencias (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    ocorrencia_id BIGINT UNSIGNED NOT NULL,
    caminho_arquivo VARCHAR(255) NOT NULL, -- Armazena o caminho relativo do arquivo no disco local
    created_at TIMESTAMP NULL,
    FOREIGN KEY (ocorrencia_id) REFERENCES ocorrencias(id) ON DELETE CASCADE
);

-- Tabela de Consolidação Financeira Mensal
CREATE TABLE financeiro_mensal (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    cuidador_id BIGINT UNSIGNED NOT NULL,
    mes TINYINT NOT NULL,
    ano SMALLINT NOT NULL,
    horas_diurnas INT DEFAULT 0,
    horas_noturnas INT DEFAULT 0,
    horas_fim_semana INT DEFAULT 0,
    valor_total DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    UNIQUE KEY idx_cuidador_periodo (cuidador_id, mes, ano),
    FOREIGN KEY (cuidador_id) REFERENCES cuidadores(id) ON DELETE CASCADE
);
```

## 9. Arquitetura de Execução Recomendada (Foco: Baixo Custo)

- **Framework:** Laravel 11+ rodando em PHP 8.2 ou superior.
    
- **Frontend / UI:** Monolito Blade Views responsivo integrado ao Tailwind CSS para estilização _mobile-first_. Alpine.js injetado diretamente nas views para lidar com interatividades assíncronas simples via AJAX (ex: abrir modais, requisições rápidas de check-in sem recarregar a página).
    
- **Banco de Dados:** Servidor MySQL 8.0+ nativo da própria hospedagem Hostinger.
    
- **Geração de Relatórios:** Utilização do pacote Composer `barryvdh/laravel-dompdf`, permitindo desenhar relatórios em HTML e convertê-los diretamente em arquivos PDF para download rápido pelo usuário.
    
- **Armazenamento:** Sistema de arquivos local do servidor (`Storage` do Laravel). Os uploads serão salvos em um diretório não público e disponibilizados via execução do comando `php artisan storage:link`, eliminando qualquer necessidade de custos com buckets S3 na nuvem.
    
- **Infraestrutura / Hospedagem:** Plano de Hospedagem Compartilhada Avançada ou VPS Econômica da Hostinger gerenciada através do painel de controle gráfico (hPanel), utilizando deploy simples via Git integrado.
    

