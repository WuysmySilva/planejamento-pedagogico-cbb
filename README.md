# Planejamento Pedagógico · Colégio Batista Brasil (Vila Mariana)

Plataforma das professoras da Educação Infantil e dos Anos Iniciais (2027) para:
- planejamento semanal e roteiros de estudo;
- cronograma de provas e diagnósticas do 1º ano;
- Batista Informa em PDF;
- projetos anuais (Pequenos Cientistas e Feira Literária).

Ela é um site estático: HTML, CSS e JavaScript, sem etapa de build. Tem três peças:
- **Vercel:** publica o site.
- **Supabase:** guarda os dados, faz o login e guarda os anexos.
- **Microsoft:** o login com a conta Microsoft da pessoa.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html`, `app.js` | Telas da plataforma |
| `pdf.js`, `fonts.js`, `logos.js` | Geração dos PDFs (Poppins + logo do Colégio) |
| `projetos.js` | Semanas, calendário e textos dos dois projetos |
| `runtime.js` | Conexão com o Supabase (login, banco, anexos, downloads) |
| `config.js` | Endereço e chave pública do Supabase (**preencher**) |
| `supabase/schema.sql` | Tabelas e regras de acesso |
| `supabase/seed.sql` | Etapas 2027, atribuições iniciais e cronograma de provas |
| `materiais/`, `img/` | Apostilas, diários, passaportes, apresentações e artes |

## Passo a passo

### 1. Supabase (banco e login)
1. Crie um projeto em https://supabase.com, de preferência na região **South America (São Paulo)**.
2. Em **SQL Editor**, rode primeiro `supabase/schema.sql` e depois `supabase/seed.sql`.
3. Para incluir outra pessoa na gestão com acesso total, rode a linha abaixo trocando o e-mail. A Ana já entra como gestora.
   ```sql
   insert into public.admins (email) values ('seu.email@redebatista.edu.br');
   ```
4. Em **Project Settings > API**, copie a **Project URL** e a chave **anon public** para o `config.js`.

### 2. Microsoft 365 (feito pela TI da Rede Batista)
1. No portal do Azure (Microsoft Entra ID), abra **App registrations > New registration**.
   - Tipo de conta: **Accounts in any organizational directory and personal Microsoft accounts** (qualquer conta Microsoft; quem libera o acesso é a gestão).
   - Redirect URI (Web): `https://SEU-PROJETO.supabase.co/auth/v1/callback`
2. Em **Certificates & secrets**, crie um **Client secret**.
3. Anote o **Application (client) ID** e o **Directory (tenant) ID**.

### 3. Ligar o login Microsoft no Supabase
1. Em **Authentication > Providers > Azure**: ative a opção e cole o Client ID e o Secret.
   - Em **Azure Tenant URL**, use `https://login.microsoftonline.com/common` (qualquer conta Microsoft).
2. Em **Authentication > URL Configuration**:
   - **Site URL**: o endereço da Vercel (ex.: `https://planejamento-cbb.vercel.app`).
   - **Redirect URLs**: o mesmo endereço.

### 4. Vercel (publicação)
1. Em https://vercel.com, clique em **Add New > Project** e importe este repositório do GitHub.
2. Use **Framework Preset: Other**, deixe o **Build Command** vazio e use `.` como **Output Directory**.
3. Clique em **Deploy**. Depois, volte ao passo 3 e confirme o endereço final.

## Como funciona o acesso
- **Entrada:** a pessoa entra com a conta Microsoft. Não há restrição de domínio de e-mail: qualquer conta pode pedir acesso, mas só vê alguma coisa depois que a gestão libera.
- **Primeiro acesso:** ela seleciona o próprio nome. O pedido aparece para a gestão na aba **Acessos**.
- **Níveis de acesso:**
  - Professora: edita só as próprias turmas e componentes.
  - Somente leitura: vê as próprias turmas, sem editar.
  - Coordenação: vê e edita todas as turmas.
- **Gestão (tabela `admins`):** cronograma, etapas, Batista Informa (mensagem e pontos), equipe e acessos.
- **Onde as regras valem:** no próprio banco (RLS), e não só na tela. Uma professora não consegue ler nem gravar planejamentos de turmas que não são dela, nem pelas ferramentas do navegador.
- **Anexos:** as diagnósticas e as fotos do Batista Informa ficam num espaço privado do Supabase. As apostilas e os materiais dos projetos ficam em `materiais/` e são públicos para quem tiver o link do arquivo.

## Observações
- O repositório deve ser **privado**, porque contém nomes e RAs da equipe.
- As atribuições do `seed.sql` são as de 2026 e servem de ponto de partida. Ajuste na aba **Equipe** quando a grade 2027 estiver pronta.
- As fotos do livro e do autor enviadas na versão do claude.ai não vêm junto. Envie de novo pela aba **Batista Informa**.
