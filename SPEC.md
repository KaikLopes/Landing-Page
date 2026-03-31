# Landing Page Odontológica Premium — SPEC.md

## 1. Concept & Vision

Landing page de alto padrão para portfólio de desenvolvedor front-end. O objetivo não é representar uma clínica real, mas **demonstrar maestria técnica** — animações fluidas, design premium, e atenção a detalhes que separam profissionais de amadores. A estética é **"luxury dark minimal"**: fundo escuro, acentos dourados, tipografia elegante, e micro-interações que fazem o usuário sentir que está navegando em um site de grife.

A experiência deve comunicar: *"este dev não só sabe CSS — ele entende design."*

---

## 2. Design Language

### Aesthetic Direction
Inspirado em marcas de whisky premium, boutiques de moda, e clínicas dentárias de Beverly Hills. Referências visuais: site da Byredo, Aesop, eemm medical.

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#0A0A0A` | Fundo principal |
| `--bg-secondary` | `#141414` | Cards, seções alternadas |
| `--bg-tertiary` | `#1A1A1A` | Hover states, bordas |
| `--accent-gold` | `#D4AF37` | CTAs, destaques, hover |
| `--accent-gold-light` | `#E8C547` | Gradientes, glow |
| `--text-primary` | `#FAFAFA` | Títulos, texto principal |
| `--text-secondary` | `#A3A3A3` | Subtítulos, descrições |
| `--text-muted` | `#525252` | Labels, placeholders |
| `--glass-bg` | `rgba(255,255,255,0.03)` | Glassmorphism cards |
| `--glass-border` | `rgba(255,255,255,0.08)` | Bordas de glass |

### Typography
- **Headings**: `Playfair Display` (serif, elegante) — weights 400, 500, 600
- **Body**: `Montserrat` (sans-serif, legível) — weights 300, 400, 500, 600
- **Accent/Labels**: `Montserrat` uppercase, letter-spacing 0.2em

**Scale (clamp for fluid type):**
```
--text-hero: clamp(3rem, 8vw, 6rem)
--text-h1: clamp(2.5rem, 5vw, 4rem)
--text-h2: clamp(1.75rem, 3vw, 2.5rem)
--text-h3: clamp(1.25rem, 2vw, 1.5rem)
--text-body: clamp(0.875rem, 1.5vw, 1rem)
--text-small: clamp(0.75rem, 1vw, 0.875rem)
```

### Spatial System
```
--space-xs: 0.5rem
--space-sm: 1rem
--space-md: 2rem
--space-lg: 4rem
--space-xl: 8rem
--space-section: clamp(5rem, 12vw, 10rem)
```

### Motion Philosophy
Animação é **narrativa**, não decoração. Cada movimento comunica ou guia. Princípios:

1. **Reveal on Scroll** — elementos surgem com `opacity: 0 → 1` + `translateY: 40px → 0`, `duration: 0.8s`, `ease: power3.out`
2. **Stagger** — elementos em grupo (cards, logos) aparecem sequencialmente, `0.1s` de delay entre cada
3. **Parallax** — backgrounds se movem a `0.3x` da velocidade do scroll
4. **Floating** — elementos decorativos oscillam em Y (`±10px`), `duration: 6s`, `ease: sine.inOut`, `repeat: -1`
5. **Magnetic Buttons** — botões são atraídos sutilmente pelo cursor quando em hover (máx `5px` de deslocamento)
6. **Hover states** — transições `0.3s ease`, lifts com `translateY(-4px)` + shadow gold glow

**Bibliotecas:**
- GSAP (GreenSock) + ScrollTrigger para scroll-based animations
- Lenis para smooth scrolling
- CSS transitions para hovers simples

### Visual Assets
- **Ícones**: Lucide React (stroke-width: 1.5, estilo consistente com elegância)
- **Imagens**: Unsplash (termos específicos por seção — ver abaixo)
- **Decorativos**: SVG de dentes estilizados, linhas douradas, gradientes radiais sutis
- **Glassmorphism**: backdrop-filter blur(20px) + bg semi-transparente

---

## 3. Layout & Structure

### Page Flow (Jornada do Usuário)
```
┌─────────────────────────────────────┐
│ NAVBAR (fixo, glass, aparece ao    │
│ scrollar)                           │
├─────────────────────────────────────┤
│ HERO                                │
│ - Título em Playfair + highlight    │
│ - Subtítulo sofisticado             │
│ - CTA "Agendar" magnetic            │
│ - Video/Imagem de fundo c/ overlay  │
│ - Floating elements decorativos     │
├─────────────────────────────────────┤
│ SOCIAL PROOF (logos de autoridade)  │
│ - "Certificação X" + ícones        │
│ - Marquee horizontal animado        │
├─────────────────────────────────────┤
│ PHILOSOPHY                          │
│ - Texto grande centralizado         │
│ - Ícone decorativo flutuante        │
├─────────────────────────────────────┤
│ SPECIALTIES (Cards)                 │
│ - 3 cards: Lentes, Implantes,       │
│   Harmonização                      │
│ - Hover: lift + gold glow          │
├─────────────────────────────────────┤
│ TECHNOLOGY                          │
│ - Grid 2 colunas: foto + texto     │
│ - Parallax na imagem                │
├─────────────────────────────────────┤
│ EXPERT                              │
│ - Foto dramática (crop estilo       │
│   portrait)                         │
│ - Mini bio com credenciais          │
├─────────────────────────────────────┤
│ FAQ (Acordeão)                      │
│ - Perguntas relevantes              │
│ - Animação de expand/collapse       │
├─────────────────────────────────────┤
│ CTA FINAL                           │
│ - "Pronto para transformar          │
│   seu sorriso?"                     │
│ - Botão WhatsApp grande             │
├─────────────────────────────────────┤
│ FOOTER                              │
│ - Links, contato, mapa embed       │
└─────────────────────────────────────┘
```

### Responsive Strategy
- **Desktop first** para design, com breakpoints:
  - `< 1024px`: tablet (2 cols → 1 col em vários lugares)
  - `< 640px`: mobile (stack vertical, padding reduzido)
- Navbar: hamburger menu em mobile com overlay fullscreen
- Cards: grid 3 cols → 2 cols → 1 col

---

## 4. Features & Interactions

### Navbar
- Fixo no topo, Initially transparent
- Ao scrollar `> 100px`: bg fica `glass` (blur + semi-transparente), borda bottom aparece
- Links: hover com underline que expande da esquerda
- CTA "Agendar" pequeno no canto direito

### Hero Section
- Título com palavra em **highlight gold** (text-gradient ou underline)
- Subtítulo com fade-in delayed (0.5s após título)
- CTA button: magnetic effect + hover glow
- Background: imagem com overlay gradient escuro (para legibilidade)
- Floating elements: 3-4 formas geométricas douradas flutuando lentamente
- Scroll indicator: seta animada pulsando no bottom

### Social Proof
- 5-6 logos/certificações em row horizontal
- Animação de marquee (scroll contínuo, CSS ou GSAP)
- Pausa no hover

### Philosophy
- Section com bg `--bg-secondary`
- Quote grande centralizada em Playfair Display italic
- Ícone de aspas decorativo flutuante
- Linha dourada divisória animada

### Specialties Cards
- Grid 3 cols
- Cada card: ícone + título + descrição curta
- Hover state:
  - `translateY(-8px)`
  - box-shadow com glow dourado (`0 20px 40px rgba(212,175,55,0.15)`)
  - borda fica gold
- Stagger animation on scroll (ScrollTrigger)

### Technology Section
- Layout asymmetric: imagem grande à esq, texto à dir (ou invertido em mobile)
- Imagem com parallax (move slower que scroll)
- Bullet points com ícones customizados
- Floating decorative element no canto

### Expert Section
- Foto estilizada (crop portrait, possivelmente com overlay gradient)
- Nome em h2, título/credenciais em text-secondary
- Breve bio (2-3 linhas)
- Números de impacto ("+5000 sorrisos", "15 anos experiência") com counter animation

### FAQ Accordion
- 5 perguntas relevantes
- Click expande com GSAP (height 0 → auto, com ease)
- Ícone `+` que vira `−` quando aberto
- Só um item aberto por vez
- Stagger on scroll

### Final CTA
- Section full-width com bg gradiente sutil (dark → slightly gold)
- Título emocional
- Botão WhatsApp grande com ícone
- Hover: scale(1.05) + glow

### Footer
- 3 colunas: logo+desc, links, contato
- Mapa embed (Google Maps iframe)
- Copyright + links legais
- Social icons (Instagram, LinkedIn)

---

## 5. Component Inventory

### `<Button>`
- **Variants**: primary (gold bg), secondary (outline gold), ghost
- **States**: default, hover (magnetic + glow), active (scale 0.98), disabled (opacity 0.5)
- **Sizes**: sm, md, lg

### `<Card>`
- **Variants**: specialty, feature, testimonial
- **States**: default, hover (lift + glow), focus
- Glass morphism bg por padrão

### `<Accordion>`
- States: collapsed, expanded
- Animação: height transition + icon rotation
- Keyboard accessible (Enter/Space to toggle)

### `<Navbar>`
- States: transparent (top), glass (scrolled), mobile-open
- Mobile: fullscreen overlay com links centralizados

### `<Section>`
- Wrapper com padding vertical responsivo
- Optional bg variant (primary, secondary, gradient)

### `<FloatingElement>`
- SVG ou div com animação CSS keyframes
- Variantes de tamanho e cor

### `<ScrollReveal>`
- Wrapper component que aplica opacity/translate animation on scroll
- Props: delay, direction (up, left, right)

### `<MagneticButton>`
- Button que tracking cursor e desloca levemente

---

## 6. Technical Approach

### Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS (para utilities) + CSS Modules (para componentes complexos)
- **Animations**: GSAP + ScrollTrigger + Lenis
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Montserrat)

### Architecture
```
/app
  /page.tsx          — Landing page completa
  /layout.tsx        — Root layout c/ fonts, metadata
  /globals.css       — CSS variables, resets, base styles
/components
  /ui
    Button.tsx
    Card.tsx
    Accordion.tsx
    Section.tsx
    FloatingElement.tsx
    ScrollReveal.tsx
    MagneticButton.tsx
  /sections
    Navbar.tsx
    Hero.tsx
    SocialProof.tsx
    Philosophy.tsx
    Specialties.tsx
    Technology.tsx
    Expert.tsx
    FAQ.tsx
    FinalCTA.tsx
    Footer.tsx
/lib
  /animations.ts     — GSAP/Lenis setup
  /hooks.ts           — useScrollReveal, useMagnetic, etc.
/public
  /images             — Imagens da page
```

### Performance
- Next.js Image component com lazy loading
- Font display: swap
- GSAP code-splitting ( só carrega o necessário)
- Lenis para smooth scroll ( lightweight)

---

## 7. Image Search Terms

Quando chegar a hora de buscar imagens, usar estes termos no Unsplash:

| Seção | Termos de Busca |
|-------|-----------------|
| Hero BG | `luxury dental clinic dark`, `modern interior dark moody` |
| Expert | `portrait man dark background dramatic lighting`, `business portrait professional dark` |
| Technology | `dental equipment scanner 3d`, `medical technology modern` |
| Clinic | `luxury clinic interior warm lighting`, `modern medical office design` |
| Abstract | `gold foil texture`, `dark gradient abstract` |

---

## 8. Copy (Textos)

### Hero
- **Título**: "Odontologia que Transforma"
- **Subtítulo**: "Onde a precisão técnica encontra a arte do sorriso perfeito"

### Philosophy
- **Quote**: "Acreditamos que cada sorriso é uma obra de arte. E como toda obra prima, merece ser tratada com excelência."

### Specialties
- **Lentes**: "Lentes de Contato Dental — Minimalismo que ilumina"
- **Implantes**: "Implantes Dentários — Raízes de confiança"
- **Harmonização**: "Harmonização Orofacial — Equilíbrio entre ciência e estética"

### Expert
- **Nome**: "Dr. Rafael Mendes"
- **Título**: "Especialista em Implantodontia e Estética Dental"
- **Credenciais**: "Membro da ABO | Certificação Invisalign | 15+ anos de experiência"

### FAQ (Perguntas)
1. "Quanto tempo dura o tratamento com lentes de contato dental?"
2. "Implantes dentários são seguros?"
3. "O tratamento é doloroso?"
4. "Quais formas de pagamento são aceitas?"
5. "Como funciona o agendamento?"
