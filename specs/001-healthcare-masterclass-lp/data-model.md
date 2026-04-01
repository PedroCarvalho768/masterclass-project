# Data Model: Landing Page Masterclass Saúde

**Feature**: 001-healthcare-masterclass-lp

## Estrutura de Elementos da Página

### 1. Seções Principais

| Seção | Conteúdo | Props |
|-------|----------|-------|
| Header | Logo, navegação, CTA | sticky, transparente no topo |
| Hero | Título principal, subtítulo, CTA primário | background imagem/gradiente |
| Público-Alvo | Quem é o serviço | cards ou texto |
| Áreas (3x) | Vendas, Marketing, IA | accordion ou grid |
| Benefícios | Por que escolher | ícones + texto |
| Social Proof | Depoimentos ou números | carousel ou grid |
| CTA Final | Inscrição/Contato | banner destacável |
| Footer | Contato, links, copyright | simples |

### 2. Componentes UI

| Componente | Descrição | Estados |
|------------|-----------|---------|
| Button | CTAs principais e secundários | default, hover, disabled |
| Card | Área de conteúdo | default, hover |
| Icon | Representação visual | - |
| Image | Assets visuais | lazy-loaded |
| Section | Container de conteúdo | - |

### 3. Definições de Estilo (Tokens)

```css
--color-primary: #1a365d;      /* Navy - elegância */
--color-accent: #c9a227;        /* Dourado - premium */
--color-text: #2d3748;         /* Cinza escuro */
--color-background: #ffffff;   /* Branco */
--color-surface: #f7fafc;      /* Cinza claro */

--font-heading: 'Playfair Display', serif;
--font-body: 'Inter', sans-serif;

--spacing-sm: 0.5rem;
--spacing-md: 1rem;
--spacing-lg: 2rem;
--spacing-xl: 4rem;

--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 16px;
```

### 4. Layout Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

---

*Entidades很简单 - não há dados complexos, apenas estrutura de página estática.*