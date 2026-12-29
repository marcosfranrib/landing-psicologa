# Landing Page — Vanessa Andrade | Psicóloga Clínica (TCC)

## Estrutura de pastas

```
landing-psicologa/
├── index.html            # Documento base: apenas marcação HTML e referências
├── css/
│   └── styles.css        # Estilos customizados (grain, reveal, FAQ, scrollbar, seleção)
├── js/
│   ├── tailwind-config.js  # Tema Tailwind (cores, fontes, animações) — carrega após o CDN
│   └── main.js             # Interações: header, scroll reveal, scrollytelling TCC, parallax, FAQ
└── assets/
    └── img/              # Imagens do site (retratos, consultório, etc.)
```

## Observações

- O Tailwind é carregado via CDN (`https://cdn.tailwindcss.com`); o tema customizado fica em `js/tailwind-config.js` e precisa ser incluído **depois** do CDN.
- Os dois retratos referenciados no HTML estão em:
  - `assets/img/c4065426.png` — retrato da psicóloga (hero, 864×1152)
  - `assets/img/6e74d0bd.png` — foto no consultório (seção "Sobre", 1152×864)
  Se algum arquivo não existir, o `onerror` exibe um placeholder.
- Na seção de imagens ficam somente as versões `.png` dos retratos referenciadas pelo site.
- `index.html.bak` é o backup do arquivo original (monolítico) antes da reestruturação; pode ser removido quando não for mais necessário.
