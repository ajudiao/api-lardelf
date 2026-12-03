# Exemplos de Dados — Tabela `Services` (Trabalhos Formais e Informais)

## Estrutura da Tabela
- `id`: Identificador único (UUID)
- `name`: Nome do serviço
- `slug`: Identificador amigável para URL
- `description`: Descrição detalhada do serviço
- `isActive`: Estado de disponibilidade (`true` ou `false`)
- `createdAt`: Data e hora de criação
- `updatedAt`: Data e hora da última atualização

---

## Tabela de Exemplos

| id | name | slug | description | isActive | createdAt | updatedAt |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `550e8400-e29b-41d4-a716-446655440001` | Canalização e Reparações Hidráulicas | `canalizacao-e-reparacoes-hidraulicas` | Instalação de tubagens, reparação de fugas de água, desentupimentos e manutenção de torneiras e sanitas. | `true` | `2026-12-01T08:00:00.000Z` | `2026-12-01T08:00:00.000Z` |
| `550e8400-e29b-41d4-a716-446655440002` | Limpeza Doméstica e Diarista | `limpeza-domestica-e-diarista` | Serviços avulsos ou recorrentes de limpeza residencial, lavandaria e organização de ambientes. | `true` | `2026-12-01T08:15:00.000Z` | `2026-12-01T08:15:00.000Z` |
| `550e8400-e29b-41d4-a716-446655440003` | Contabilidade e Gestão Fiscal | `contabilidade-e-gestao-fiscal` | Abertura de empresas, declaração de impostos, fecho de contas e consultoria financeira para PMEs. | `true` | `2026-12-01T09:00:00.000Z` | `2026-12-02T11:20:00.000Z` |
| `550e8400-e29b-41d4-a716-446655440004` | Eletricista Residencial | `eletricista-residencial` | Instalação de tomadas, quadros elétricos, iluminação e diagnóstico de curto-circuitos. | `true` | `2026-12-01T09:30:00.000Z` | `2026-12-01T09:30:00.000Z` |
| `550e8400-e29b-41d4-a716-446655440005` | Explicações e Apoio Escolar | `explicacoes-e-apoio-escolar` | Aulas particulares ao domicílio ou online para ensino primário, secundário e preparação para exames. | `true` | `2026-12-01T10:00:00.000Z` | `2026-12-01T10:00:00.000Z` |
| `550e8400-e29b-41d4-a716-446655440006` | Consultoria Jurídica | `consultoria-juridica` | Elaboração e revisão de contratos, regularização documental e assessoria legal empresarial ou civil. | `true` | `2026-12-01T10:45:00.000Z` | `2026-12-01T10:45:00.000Z` |
| `550e8400-e29b-41d4-a716-446655440007` | Fretes e Mudanças | `fretes-e-mudancas` | Transporte de cargas leves, eletrodomésticos e mudanças residenciais com carrinha ou camião. | `false` | `2026-11-20T14:00:00.000Z` | `2026-12-02T16:10:00.000Z` |

---

## Formato JSON

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "name": "Canalização e Reparações Hidráulicas",
    "slug": "canalizacao-e-reparacoes-hidraulicas",
    "description": "Instalação de tubagens, reparação de fugas de água, desentupimentos e manutenção de torneiras e sanitas.",
    "isActive": true,
    "createdAt": "2026-12-01T08:00:00.000Z",
    "updatedAt": "2026-12-01T08:00:00.000Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "name": "Limpeza Doméstica e Diarista",
    "slug": "limpeza-domestica-e-diarista",
    "description": "Serviços avulsos ou recorrentes de limpeza residencial, lavandaria e organização de ambientes.",
    "isActive": true,
    "createdAt": "2026-12-01T08:15:00.000Z",
    "updatedAt": "2026-12-01T08:15:00.000Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440003",
    "name": "Contabilidade e Gestão Fiscal",
    "slug": "contabilidade-e-gestao-fiscal",
    "description": "Abertura de empresas, declaração de impostos, fecho de contas e consultoria financeira para PMEs.",
    "isActive": true,
    "createdAt": "2026-12-01T09:00:00.000Z",
    "updatedAt": "2026-12-02T11:20:00.000Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440004",
    "name": "Eletricista Residencial",
    "slug": "eletricista-residencial",
    "description": "Instalação de tomadas, quadros elétricos, iluminação e diagnóstico de curto-circuitos.",
    "isActive": true,
    "createdAt": "2026-12-01T09:30:00.000Z",
    "updatedAt": "2026-12-01T09:30:00.000Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440005",
    "name": "Explicações e Apoio Escolar",
    "slug": "explicacoes-e-apoio-escolar",
    "description": "Aulas particulares ao domicílio ou online para ensino primário, secundário e preparação para exames.",
    "isActive": true,
    "createdAt": "2026-12-01T10:00:00.000Z",
    "updatedAt": "2026-12-01T10:00:00.000Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440006",
    "name": "Consultoria Jurídica",
    "slug": "consultoria-juridica",
    "description": "Elaboração e revisão de contratos, regularização documental e assessoria legal empresarial ou civil.",
    "isActive": true,
    "createdAt": "2026-12-01T10:45:00.000Z",
    "updatedAt": "2026-12-01T10:45:00.000Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440007",
    "name": "Fretes e Mudanças",
    "slug": "fretes-e-mudancas",
    "description": "Transporte de cargas leves, eletrodomésticos e mudanças residenciais com carrinha ou camião.",
    "isActive": false,
    "createdAt": "2026-11-20T14:00:00.000Z",
    "updatedAt": "2026-12-02T16:10:00.000Z"
  }
]
```

---

## Formato SQL (`INSERT`)

```sql
INSERT INTO Services (id, name, slug, description, isActive, createdAt, updatedAt)
VALUES 
  (
    '550e8400-e29b-41d4-a716-446655440001',
    'Canalização e Reparações Hidráulicas',
    'canalizacao-e-reparacoes-hidraulicas',
    'Instalação de tubagens, reparação de fugas de água, desentupimentos e manutenção de torneiras e sanitas.',
    true,
    '2026-12-01 08:00:00',
    '2026-12-01 08:00:00'
  ),
  (
    '550e8400-e29b-41d4-a716-446655440002',
    'Limpeza Doméstica e Diarista',
    'limpeza-domestica-e-diarista',
    'Serviços avulsos ou recorrentes de limpeza residencial, lavandaria e organização de ambientes.',
    true,
    '2026-12-01 08:15:00',
    '2026-12-01 08:15:00'
  ),
  (
    '550e8400-e29b-41d4-a716-446655440003',
    'Contabilidade e Gestão Fiscal',
    'contabilidade-e-gestao-fiscal',
    'Abertura de empresas, declaração de impostos, fecho de contas e consultoria financeira para PMEs.',
    true,
    '2026-12-01 09:00:00',
    '2026-12-02 11:20:00'
  ),
  (
    '550e8400-e29b-41d4-a716-446655440004',
    'Eletricista Residencial',
    'eletricista-residencial',
    'Instalação de tomadas, quadros elétricos, iluminação e diagnóstico de curto-circuitos.',
    true,
    '2026-12-01 09:30:00',
    '2026-12-01 09:30:00'
  ),
  (
    '550e8400-e29b-41d4-a716-446655440005',
    'Explicações e Apoio Escolar',
    'explicacoes-e-apoio-escolar',
    'Aulas particulares ao domicílio ou online para ensino primário, secundário e preparação para exames.',
    true,
    '2026-12-01 10:00:00',
    '2026-12-01 10:00:00'
  ),
  (
    '550e8400-e29b-41d4-a716-446655440006',
    'Consultoria Jurídica',
    'consultoria-juridica',
    'Elaboração e revisão de contratos, regularização documental e assessoria legal empresarial ou civil.',
    true,
    '2026-12-01 10:45:00',
    '2026-12-01 10:45:00'
  ),
  (
    '550e8400-e29b-41d4-a716-446655440007',
    'Fretes e Mudanças',
    'fretes-e-mudancas',
    'Transporte de cargas leves, eletrodomésticos e mudanças residenciais com carrinha ou camião.',
    false,
    '2026-11-20 14:00:00',
    '2026-12-02 16:10:00'
  );
```
