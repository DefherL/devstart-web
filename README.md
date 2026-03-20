# Projeto-DevStart

Site profissional da DevStart — Desenvolvimento Web & Sistemas.
Estilo: Dark Luxury | Stack: HTML + CSS + JS Vanilla

## Estrutura
```
Projeto-DevStart/
├── index.html           → Página principal
├── privacidade.html     → Política de Privacidade (LGPD)
├── README.md
└── assets/
    ├── css/style.css    → Dark Luxury, BEM, responsivo
    ├── js/main.js       → Vanilla JS, Clean Code
    └── images/          → Adicionar logo e imagens aqui
```

## Deploy (Vercel — recomendado)
```bash
npm i -g vercel
cd Projeto-DevStart
vercel --prod
```

## Configurações Pendentes

### Obrigatórias
- [ ] **WhatsApp:** Substituir `5585999999999` pelo número real
- [ ] **Logo:** Adicionar logo em `assets/images/logo.png` e substituir o ícone ⬡ no HTML
- [ ] **Fotos do portfólio:** Substituir os placeholders por screenshots reais dos projetos

### Recomendadas
- [ ] **EmailJS:** Configurar serviço para envio real de formulários
  - Criar conta em emailjs.com
  - Substituir a simulação no `main.js` pelo envio real
- [ ] **Google Analytics:** Adicionar tag `G-XXXXXXXXXX` no `<head>`
- [ ] **SEO:** Atualizar `og:image` com imagem real (1200×630px)
- [ ] **Domínio:** Apontar para devstart.com.br

### Opcionais
- [ ] Adicionar depoimentos de clientes reais na seção Portfólio
- [ ] Integrar Google Analytics / Meta Pixel para campanhas

## Integrar Logo Existente
No `index.html`, substituir a linha:
```html
<span class="navbar__logo-icone">⬡</span>
```
por:
```html
<img src="assets/images/logo.png" alt="DevStart" width="40" height="40" loading="eager">
```

## Cores da Marca
- Dourado principal: `#c8a96e`
- Dourado brilho: `#e8c87a`
- Fundo: `#050508`
- Acento azul: `#4a90e2`
