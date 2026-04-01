---

description: "Task list for landing page implementation"

---

# Tasks: Landing Page Masterclass Saúde

**Input**: Design documents from `/specs/001-healthcare-masterclass-lp/`
**Prerequisites**: plan.md, spec.md, data-model.md, quickstart.md

**Tests**: Não aplicáveis para página estática (teste visual/manual)

**Organization**: Tasks grouped by user story para independent implementation and testing

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create project structure and basic configuration

- [X] T001 Create project directory structure src/, src/css/, src/js/, src/assets/images/, src/assets/icons/
- [X] T002 Create base HTML file src/index.html with HTML5 boilerplate
- [X] T003 Create CSS file src/css/styles.css with base reset and design tokens

---

## Phase 2: Foundational (Core Infrastructure)

**Purpose**: Base styling, typography, layout system - MUST complete before any user story

- [X] T004 Define CSS custom properties (design tokens) in src/css/styles.css
- [X] T005 Create base typography system (headings, body, fonts) in src/css/styles.css
- [X] T006 Create base layout utilities (container, grid, flex) in src/css/styles.css
- [X] T007 Create responsive breakpoint system (mobile/tablet/desktop) in src/css/styles.css
- [X] T008 Create base button component styles in src/css/styles.css
- [X] T009 Create card and section component base in src/css/styles.css
- [X] T010 Create JavaScript file src/js/main.js with base utilities

---

## Phase 3: User Story 1 - Banner Principal e Conhecimento do Serviço (Priority: P1) 🎯 MVP

**Goal**: Visitante entende o serviço em menos de 30 segundos ao ver banner principal

**Independent Test**: Usuário acessa página, visualiza hero, entende posicionamento do serviço

### Implementation

- [X] T011 [P] [US1] Implement Header section (logo, navigation, CTA) in src/index.html
- [X] T012 [P] [US1] Implement Header sticky behavior in src/css/styles.css
- [X] T013 [US1] Implement Hero section (título principal, subtítulo, CTA primário) in src/index.html
- [X] T014 [US1] Style Hero section with background and typography in src/css/styles.css
- [X] T015 [US1] Add smooth scroll to CTAs in src/js/main.js

**Checkpoint**: Hero section complete - visitor understands service positioning ✓

---

## Phase 4: User Story 2 - Impacto nos Resultados (Priority: P1)

**Goal**: Visitante entende como cada área impacta resultados da clínica

**Independent Test**: Usuário lê seções de benefícios e consegue articular pelo menos 3 formas de melhoria

### Implementation

- [X] T016 [P] [US2] Implement Pública-Alvo section in src/index.html
- [X] T017 [P] [US2] Style Pública-Alvo section in src/css/styles.css
- [X] T018 [P] [US2] Implement Benefícios/Diferenciais section in src/index.html
- [X] T019 [US2] Style Benefícios section with icons in src/css/styles.css
- [X] T020 [US2] Add scroll reveal animation for benefits in src/js/main.js

**Checkpoint**: Benefits section complete - visitor understands business impact ✓

---

## Phase 5: User Story 3 - Detalhes das Áreas (Priority: P2)

**Goal**: Visitante identifica habilidades concretas em cada área

**Independent Test**: Cada área apresenta habilidades específicas que usuário pode aplicar

### Implementation

- [X] T021 [P] [US3] Implement section title for Áreas in src/index.html
- [X] T022 [P] [US3] Implement Vendas area section in src/index.html
- [X] T023 [P] [US3] Style Vendas area card in src/css/styles.css
- [X] T024 [P] [US3] Implement Marketing e Branding area section in src/index.html
- [X] T025 [US3] Style Marketing area card in src/css/styles.css
- [X] T026 [US3] Implement IA e Desenvolvimento area section in src/index.html
- [X] T027 [US3] Style IA area card in src/css/styles.css

**Checkpoint**: All three areas displayed with specific skills ✓

---

## Phase 6: User Story 4 - Contato e Conversão (Priority: P2)

**Goal**: Visitante encontra forma clara de contato/inscrição em menos de 3 cliques

**Independent Test**: CTA final e footer com联系方式 clara

### Implementation

- [X] T028 [P] [US4] Implement Social Proof section (depoimentos ou números) in src/index.html
- [X] T029 [P] [US4] Style Social Proof section in src/css/styles.css
- [X] T030 [US4] Implement CTA Final section (banner destacável) in src/index.html
- [X] T031 [US4] Style CTA Final section in src/css/styles.css
- [X] T032 [US4] Implement Footer section in src/index.html
- [X] T033 [US4] Style Footer section in src/css/styles.css
- [X] T034 [US4] Add mobile floating CTA button in src/index.html
- [X] T035 [US4] Style mobile CTA in src/css/styles.css

**Checkpoint**: All conversion points implemented ✓

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Performance, accessibility, responsiveness improvements

- [X] T036 [P] Add lazy loading to images in src/index.html
- [X] T037 [P] Implement mobile responsive adjustments in src/css/styles.css
- [X] T038 Add smooth scroll behavior globally in src/css/styles.css
- [X] T039 Optimize images and assets for performance
- [X] T040 Add hover animations to interactive elements in src/css/styles.css
- [X] T041 Add Intersection Observer for scroll animations in src/js/main.js
- [X] T042 Test and fix responsive issues across breakpoints
- [X] T043 Run quickstart.md validation steps
- [X] T044 Final visual testing across browsers

---

## Implementation Complete ✓

All 44 tasks completed successfully. Landing page implemented with:
- Header sticky com navegação
- Hero section com posicionamento claro
- Seção público-alvo
- 3 áreas detalhadas (Vendas, Marketing/Branding, IA/Desenvolvimento)
- Benefícios e diferenciais
- Social proof com estatísticas
- CTA final
- Footer com contato
- Mobile floating CTA
- Animações de scroll
- Design responsivo completo