# Protótipo visual — Silva&Silva Colchões e Móveis

Protótipo estático (HTML + CSS + JavaScript puro, sem build) das três telas principais
da loja: **Home**, **Catálogo** e **Página de produto**.

## Como visualizar

- Abra o arquivo `index.html` no navegador (duplo clique), **ou**
- Na pasta do projeto, rode um servidor local:

```bash
python -m http.server 4173 --directory prototipo
```

e acesse `http://localhost:4173`.

## O que está funcionando

- Navegação entre as três páginas e menu mobile.
- **Carrinho real** (salvo no `localStorage`): adicionar, aumentar/diminuir quantidade,
  remover itens, subtotal e total.
- **Finalização pelo WhatsApp**: gera a mensagem com todos os itens, cor, tamanho e total
  e abre o `wa.me` da loja.
- **Catálogo com filtros**: categoria, cor, tamanho, faixa de preço, somente promoções,
  busca por nome e ordenação (menor/maior preço, nome).
- **Página de produto**: seleção de cor e tamanho com **preço e estoque por variação**,
  limite de quantidade pelo estoque, galeria (trocando o tom das imagens), acordeões e
  produtos relacionados.
- **Home** com hero usando a foto da loja, avaliação do Google e seção **Onde estamos**
  com mapa incorporado, endereço, horário de funcionamento e link de rota.
- Layout responsivo (desktop, tablet e celular).

## O que é provisório

| Item | Situação |
|---|---|
| Número do WhatsApp | `5511999999999` em `assets/js/app.js` (constante `WHATSAPP`) e nos links `wa.me` das páginas |
| Imagens dos produtos | Ilustrações SVG em `assets/js/arte.js` (serão substituídas pelas fotos reais no Supabase Storage) |
| Produtos, preços e estoque | Dados fixos no HTML (serão vindos do banco) |
| Login do dono / painel administrativo | Ainda não faz parte deste protótipo |
| Paginação do catálogo | Visual (links sem ação) |
| Redes sociais, e-mail e telefone | Dados de exemplo |
| Endereço e horário | Dados reais da loja (Cidade Pomar, Serra - ES) |

## Estrutura

```
prototipo/
├── index.html                 # Home
├── catalogo.html              # Catálogo com filtros
├── produto.html               # Página de produto
└── assets/
    ├── css/
    │   ├── base.css           # Variáveis, header, botões, carrinho, footer
    │   ├── componentes.css    # Cards de produto e títulos de seção
    │   ├── home.css           # Hero, categorias, banner, sobre, onde estamos
    │   ├── catalogo.css       # Topo, filtros, grade e paginação
    │   ├── produto.css        # Galeria, variações, acordeões
    │   └── responsivo.css     # Media queries
    ├── img/
    │   └── hero-loja.jpg      # Foto de fundo do hero
    └── js/
        ├── arte.js            # Sprite de ícones + ilustrações SVG
        └── app.js             # Menu, carrinho, filtros, produto e WhatsApp
```

## Próximos passos sugeridos

1. Validar este visual (cores, tipografia, organização das informações).
2. Modelar o banco no Supabase (categorias, produtos, variações com estoque, imagens, promoções).
3. Criar o painel administrativo com login do dono (Supabase Auth + RLS).
4. Trocar os dados fixos do protótipo pelas consultas ao Supabase.
5. Configurar o número real do WhatsApp, deploy e domínio.
