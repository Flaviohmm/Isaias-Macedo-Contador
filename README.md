# Isaias Macedo Contador — site (React + TypeScript + Tailwind CSS)

Stack: **React 18 + TSX**, **Vite 6** e **Tailwind CSS v4**.

## Rodar no computador

Requer Node.js 20 ou mais novo.

```bash
npm install
npm run dev      # abre em http://localhost:5173
```

## Personalizar

Todos os dados de contato (WhatsApp, CRC, e-mail, endereço, redes) ficam em
**`src/config.ts`**. Edite ali e o site inteiro atualiza.

- WhatsApp: só números, com 55 + DDD. Ex.: `5584999999999`
- Foto: substitua `src/isaias.jpg` mantendo o mesmo nome.
- Cores e fontes: bloco `@theme` em `src/index.css` (viram classes como `bg-azul`, `text-amarelo`).
- Textos dos serviços: `src/components/Servicos.tsx`
- Perguntas frequentes: `src/components/Duvidas.tsx`
- Botões, container e títulos de seção reutilizáveis: `src/components/ui.tsx`

## Estrutura

```
src/
  config.ts            dados do escritório
  index.css            Tailwind + tema (cores/fontes)
  App.tsx              ordem das seções
  components/
    Header.tsx         menu (com versão mobile)
    Hero.tsx           topo com foto
    Servicos.tsx       cards de serviços
    ComoFunciona.tsx   3 passos
    Sobre.tsx
    Duvidas.tsx        perguntas frequentes
    Chamada.tsx        chamada final
    Rodape.tsx
    BotaoWhatsapp.tsx  botão flutuante
    Icones.tsx
    ui.tsx
```

## Publicar

```bash
npm run build    # verifica os tipos e gera a pasta dist/
```

Envie a pasta `dist/` para Netlify (arraste a pasta em app.netlify.com/drop),
Vercel, Hostinger ou qualquer hospedagem de site estático.
