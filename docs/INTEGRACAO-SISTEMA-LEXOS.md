# Integração futura com o sistema interno da LEX.OS

## Objetivo

Este projeto foi construído como protótipo funcional portátil. Ele serve para validar navegação, hierarquia visual e fluxos principais antes de acoplar o CRM ao sistema interno mantido pela equipe da LEX.OS.

## Rotas recomendadas no sistema definitivo

| Rota | Módulo |
| --- | --- |
| `/crm` | Visão geral |
| `/crm/casos` | Casos e processos |
| `/crm/contatos` | Clientes, partes e contatos |
| `/crm/agenda` | Agenda jurídica |
| `/crm/tarefas` | Tarefas e providências |
| `/crm/atendimento` | Conversas e triagem |
| `/crm/documentos` | Arquivos controlados |
| `/crm/auditoria` | Trilha de auditoria |

## Entidades mínimas

- `organizations`
- `profiles`
- `contacts`
- `clients`
- `legal_cases`
- `case_parties`
- `case_assignments`
- `legal_events`
- `tasks`
- `conversations`
- `conversation_states`
- `internal_notes`
- `documents`
- `conflict_checks`
- `audit_logs`

## Separação obrigatória

- Os dados demonstrativos de `script.js` não devem seguir para produção.
- Dados jurídicos devem ficar em projeto Supabase separado ou schema isolado.
- Operações comuns devem usar tokens de usuário e RLS.
- A `service role` deve ser reservada para tarefas administrativas server-side.
- Documentos, notas internas e estratégias não devem ser enviados automaticamente para IA, WhatsApp ou Chatwoot.
- Respostas com orientação jurídica devem exigir aprovação humana.

## Sequência recomendada

1. Receber `CONTEXTO_SISTEMA_LEXOS.md`.
2. Identificar stack, autenticação, navegação e design system existentes.
3. Converter esta interface em componentes do sistema interno.
4. Versionar migrations e RLS.
5. Conectar os módulos P0: casos, contatos, tarefas, agenda e auditoria.
6. Integrar WhatsApp, Chatwoot e n8n em uma segunda etapa.
7. Adicionar IA assistida apenas com trilha de aprovação humana.
