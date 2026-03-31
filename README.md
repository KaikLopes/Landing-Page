# Dr. Rafael Mendes — Landing Page

> Landing page premium para odontologia de excelência — transmite confiança, profissionalismo e cuidado humano.

![Status](https://img.shields.io/badge/status-ativo-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-38bdf8)
![License](https://img.shields.io/badge/license-privado-red)

## Funcionalidades

- **Design Premium** — Interface elegante que transmite confiança e excelência profissional
- **Animações Suaves** — Efeitos de scroll com GSAP para uma experiência imersiva
- **Responsivo** — Adaptado para todos os dispositivos (mobile, tablet e desktop)
- **Performance** — Otimizado com Next.js 16 e Turbopack para carregamento rápido
- **SEO Otimizado** — Estruturado para buscas e compartilhamento em redes sociais
- **Seções Informativas**
  - Apresentação do profissional
  - Especialidades e serviços
  - Diferenciais da clínica
  - Contato e agendamento

## Stack Tecnológica

| Camada | Tecnologias |
|--------|-------------|
| **Framework** | Next.js 16 (Turbopack) |
| **Linguagem** | TypeScript |
| **Estilização** | Tailwind CSS |
| **Animações** | GSAP (ScrollTrigger) |
| **Ícones** | Lucide React |

## Getting Started

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- npm ou yarn
- Git

### Instalação

```bash
# Clonar o repositório
git clone https://github.com/KaikLopes/dr-rafael-mendes.git
cd dr-rafael-mendes

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview da produção
npm run start
```

### Desenvolvimento

O servidor de desenvolvimento estará disponível em `http://localhost:3000`.

```bash
# Com hot reload
npm run dev

# Verificar tipos TypeScript
npm run lint

# Format código
npm run format
```

## Estrutura do Projeto

```
landing-page/
├── app/
│   ├── globals.css      # Estilos globais e tokens de design
│   ├── layout.tsx       # Layout principal com fonts e metadata
│   └── page.tsx         # Página inicial (componentes de seção)
├── components/
│   ├── LenisProvider.tsx   # Smooth scroll provider
│   ├── sections/           # Seções da landing page
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── SocialProof.tsx
│   │   ├── Philosophy.tsx
│   │   ├── Specialties.tsx
│   │   ├── Technology.tsx
│   │   ├── Expert.tsx
│   │   ├── FAQ.tsx
│   │   ├── FinalCTA.tsx
│   │   └── Footer.tsx
│   └── ui/                 # Componentes reutilizáveis
│       ├── Accordion.tsx
│       ├── Button.tsx
│       ├── FloatingElement.tsx
│       └── ScrollReveal.tsx
├── lib/
│   └── utils.ts         # Utilitários e helpers
├── public/
│   └── images/          # Assets de imagem
├── tailwind.config.ts   # Configuração do Tailwind
├── tsconfig.json        # Configuração do TypeScript
└── next.config.ts       # Configuração do Next.js
```

## Deploy

O deploy é feito automaticamente na [Vercel](https://vercel.com) ao fazer push na branch `main`.

```bash
# Vincular ao Vercel (primeira vez)
npx vercel

# Deploy de produção
npx vercel --prod
```

## Licença

Privado — Dr. Rafael Mendes. Todos os direitos reservados.

---

Desenvolvido com cuidado e dedicação.
