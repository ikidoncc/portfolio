# ADR-0001: Seleção de Stack Tecnológica e Arquitetura do Backend

- Status: Accepted
- Date: 2026-11-03

## Context

O portfólio pessoal precisa atender a requisitos estritos de:
1. Performance excelente, acessibilidade (WCAG) e SEO para todas as páginas de conteúdo (Home, About, Skills, Projects).
2. Envio funcional e seguro de e-mails de contato para a caixa Gmail pessoal, exigindo credenciais seguras, autenticação TLS/OAuth 2.0 e endpoint protegido contra spam e abusos.
3. Conformidade com as diretrizes de engenharia de `AGENTS.md` (TDD, Clean Architecture pragmática, ausência de bibliotecas de criptografia proprietárias não auditadas).

A especificação em `PROJECT_SPEC.md` mencionou a possibilidade de manter um experimento de servidor HTTP em Assembly x86-64 puro com syscalls Linux. No entanto:
- O ambiente não possui `nasm` instalado.
- Implementar TLS/HTTPS e handshake seguro para SMTP ou OAuth 2.0 do zero em Assembly viola a diretriz de segurança expressa em `AGENTS.md` ("Use established, maintained libraries for cryptography and security-sensitive protocols").
- A própria `PROJECT_SPEC.md` determina que, caso a implementação em Assembly se torne impraticável para um requisito de produção, a limitação deve ser documentada e uma alternativa segura proposta.

## Decision

1. **Framework e Runtime Principal**: Adotar **Astro** com **TypeScript** e **Node.js** (v24).
   - O Astro utiliza a arquitetura de ilhas (*Islands Architecture*), gerando HTML estático puro (Zero JavaScript por padrão) para apresentação e permitindo hidratação seletiva para componentes interativos.
   - O Astro oferece suporte nativo a endpoints de API (`/api/contact`), permitindo executar lógica de backend segura sem expor variáveis no cliente.
2. **Camada Interativa (Ilhas)**: Adotar **React** pontualmente apenas para o componente do formulário de contato (`ContactForm`), onde há controle de estado local, validações em tempo real e feedbacks assíncronos.
3. **Camada de Backend e Envio de E-mail**: Utilizar **Nodemailer** integrado ao endpoint Astro, com credenciais armazenadas exclusivamente em variáveis de ambiente de servidor.
4. **Camada de Domínio e Casos de Uso**: Implementar entidades e regras de negócio puras em TypeScript, desacopladas do framework, com validação de esquema via **Zod**.
5. **Estilização e Design Tokens**: **Tailwind CSS**, mapeando os tokens visuais definidos em `PROJECT_SPEC.md` (paleta escura, fontes e espaçamentos).
6. **Suíte de Testes e TDD**: **Vitest**, garantindo execução ultrarrápida para o ciclo Red-Green-Refactor.

## Consequences

- **Benefícios**:
  - Máxima pontuação de SEO e carregamento imediato (Core Web Vitals).
  - Segurança comprovada no envio de e-mails sem risco de vazamento de credenciais ou vulnerabilidades de criptografia customizada.
  - Suporte completo a TDD no núcleo da aplicação (`src/core/`).
  - Stack homogênea em TypeScript com tipagem estrita de ponta a ponta.
- **Trade-offs / Riscos**:
  - O experimento de Assembly x86-64 não será utilizado para o servidor HTTP de produção do portfólio; em vez disso, o conhecimento em Assembly, C e sistemas de baixo nível de João será exibido como destaque técnico nas seções de Projetos e Habilidades.

## Alternatives considered

- **Servidor HTTP em Assembly x86-64 com NASM**: Descartado para produção por ausência do compilador no ambiente, complexidade desproporcional e inviabilidade de implementar TLS/OAuth de forma segura sem bibliotecas externas auditadas.
- **Next.js (App Router)**: Descartado por incluir runtime de JavaScript consideravelmente maior para páginas essencialmente estáticas de portfólio em comparação ao Astro.
- **HTML/CSS/JS Estático Puro sem Framework**: Descartado pela falta de suporte nativo a rotas de API seguras para o formulário de contato e menor manutenibilidade de componentes.
