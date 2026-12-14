# Planejamento Pedagógico · Colégio Batista Brasil (Vila Mariana)

Plataforma das professoras da Educação Infantil e dos Anos Iniciais (2027) para:
- planejamento semanal e roteiros de estudo;
- cronograma de provas e diagnósticas do 1º ano;
- Batista Informa em PDF;
- projetos anuais (Pequenos Cientistas e Feira Literária).

Ela é um site estático: HTML, CSS e JavaScript, sem etapa de build. Tem três peças:
- **Vercel:** publica o site.
- **Supabase:** guarda os dados, os anexos e as contas (login com e-mail e senha).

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
3. Em **Authentication > Sign In / Providers**:
   - deixe **Email** ativado;
   - desligue **Confirm email**. O envio de e-mails padrão do Supabase é muito limitado, e quem confere cada pessoa é a gestão, na aba Acessos.
4. Em **Project Settings > API**, copie a **Project URL** e a chave **anon public** para o `config.js`.

### 2. Vercel (publicação)
1. Em https://vercel.com, clique em **Add New > Project** e importe este repositório do GitHub.
2. Use **Framework Preset: Other**, deixe o **Build Command** vazio e use `.` como **Output Directory**.
3. Clique em **Deploy**.

### 3. Ativar a gestão (Ana e você)
1. A Ana abre o site, clica em **Primeiro acesso**, escolhe "Não encontrei meu nome", escreve o nome e cria a senha com `prof.anaflavia@redebatista.edu.br`.
2. Para você também ser gestor, faça o mesmo com o seu e-mail e rode no **SQL Editor**, trocando o e-mail:
   ```sql
   insert into public.admins (email) values ('seu.email@exemplo.com') on conflict do nothing;
   ```
3. Depois que as contas estiverem criadas, rode no **SQL Editor**:
   ```sql
   update public.admins a set uid = u.id
   from auth.users u where lower(u.email) = lower(a.email) and a.uid is null;
   ```
4. Recarregue o site: a Ana passa a entrar como **Coordenadora · gestora**.

A gestão fica presa à **conta** criada (não só ao e-mail). Por isso, ninguém vira gestor criando uma conta com o e-mail da Ana. Se o cadastro da Ana disser que o e-mail já tem conta antes de ela criar a dela, apague essa conta em **Authentication > Users** e peça para ela criar de novo.

## Como funciona o acesso
- **Entrada:** e-mail e senha. Não há restrição de domínio de e-mail: qualquer pessoa pode pedir acesso, mas só vê alguma coisa depois que a gestão libera. A sessão vale só para a aba aberta: ao fechar o navegador, é preciso entrar de novo.
- **Primeiro acesso:** a pessoa seleciona o próprio nome, digita o e-mail e cria a senha. O pedido aparece para a gestão na aba **Acessos**, com o nome escolhido, para conferir antes de liberar.
- **Esqueci a senha:** na aba **Acessos**, a gestão clica em **Redefinir senha** e recebe uma senha provisória para entregar à professora. Depois de entrar, ela troca no botão **Trocar senha**, no topo. As senhas das contas de gestão só podem ser alteradas em **Authentication > Users**, no Supabase.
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
