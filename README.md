# Parque das Árvores — Prévia Conceitual de Redesign

> **Aviso importante:** Este projeto é uma **demonstração independente** criada como proposta visual e estrutural para apresentação ao proprietário/comercializador do empreendimento. **Não é o site oficial** do Condomínio Residencial de Lotes Parque das Árvores.

## Sobre o projeto

Landing page *single page* responsiva (desktop e mobile) desenvolvida a partir das informações públicas exibidas na página original (`https://phercon.my.canva.site/parque-das-arvores`), sem adição de dados fictícios de preços, disponibilidade de lotes, depoimentos ou canais de contato inexistentes.

### Principais melhorias em relação à versão atual
- **Primeira dobra equilibrada:** hierarquia tipográfica clara, sem títulos excessivamente grandes, e chamada para ação em português com alto contraste (substituindo o elemento decorativo `"Get Started"` em inglês e baixo contraste).
- **Leitura mobile real:** layout totalmente responsivo com tipografia legível em telas pequenas — especialmente na seção de contato, que na versão atual fica reduzida demais no celular.
- **Navegação objetiva:** menu fixo com âncoras diretas para as seções principais (*O Empreendimento*, *Localização*, *Lazer*, *Segurança* e *Contato*) e menu acessível no mobile.
- **Organização visual:** substituição dos blocos repetitivos em formato de papel/clipe sobre fundo verde saturado por uma identidade editorial sóbria inspirada nas cores do brasão oficial (verde-floresta, oliva e dourado).
- **Galeria e implantação ampliáveis:** perspectivas 3D devidamente legendadas (com aviso *Imagens meramente ilustrativas*) e vista aérea clicável em lightbox acessível por teclado.
- **Desempenho e acessibilidade:** HTML semântico, contraste WCAG AA/AAA, navegação por teclado (`skip link`, foco visível, lightbox acessível), imagens otimizadas localmente (redução de ~87% no mapa aéreo) e carregamento progressivo.
- **Contatos acionáveis:** telefones com link direto de chamada (`tel:`), e-mail com `mailto:`, opção de cópia rápida e link para o endereço oficial de vendas no mapa.

## Estrutura de arquivos

```text
parque-das-arvores/
├── index.html
├── netlify.toml
├── .gitignore
├── README.md
├── assets/
│   ├── favicon.svg
│   └── images/
│       ├── logo-parque-das-arvores.jpg
│       ├── mapa-aereo-implantacao.jpg
│       ├── render-portaria.jpg
│       ├── render-salao-festas.jpg
│       ├── render-piscinas.jpg
│       ├── render-espaco-fitness.jpg
│       └── familia-privacidade.jpg
├── css/
│   └── styles.css
└── js/
    └── main.js
```

## Como subir para o GitHub

No diretório `parque-das-arvores`:

```bash
git init
git add .
git commit -m "feat: prévia conceitual de landing page Parque das Árvores"
git branch -M main
git remote add origin https://github.com/m4ik-crtl/parque-das-arvores.git
git push -u origin main
```

## Como publicar no Netlify

O projeto é 100% estático (sem necessidade de build) e já inclui `netlify.toml` configurado com `publish = "."` e cabeçalhos de segurança e cache.

1. Acesse [app.netlify.com](https://app.netlify.com/) e clique em **Add new project** → **Import an existing project**.
2. Conecte seu repositório do GitHub.
3. Confirme as configurações:
   - **Base directory:** deixe em branco (ou `parque-das-arvores` caso suba a pasta mãe `Imoveis - Project` como monorepo).
   - **Build command:** deixe em branco.
   - **Publish directory:** `.` (já definido no `netlify.toml`).
4. Clique em **Deploy**.

> **Nota sobre indexação:** enquanto a página for usada como demonstração independente, a tag `<meta name="robots" content="noindex, nofollow">` em `index.html` impede que ela concorra com o site oficial nos buscadores. Caso a proposta seja aprovada e oficializada pelo proprietário, basta remover essa tag e o aviso de demonstração.
