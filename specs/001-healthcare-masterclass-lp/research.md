# Research: Landing Page Masterclass Saúde

**Feature**: 001-healthcare-masterclass-lp  
**Date**: 31/03/2026

## Decisões Técnicas

### Abordagem de Desenvolvimento

**Decisão**: Página estática HTML5/CSS3/JS sem framework

**Rationale**: 
- Especificação original não menciona necessidade de backend
- Landing page única não justifica complexidade de frameworks
- Melhor performance e carregamento rápido
- Manutenção simples para equipe não-técnica posteriormente

**Alternativas Consideradas**:
- Next.js/React: Excesso para landing page única - adiciona complexidade desnecessária
- WordPress: Overhead de CMS para página estática simples
- Webflow/Construtores: Limitado para customização - não atende necessidade de "identidade visual elegante"

### Design System

**Decisão**: CSS custom com variáveis para identidade visual clássica

**Rationale**:
- Controle total sobre estética "elegante, clássica e incisiva"
- Sem dependências de frameworks de UI
- CSS moderno (custom properties, flexbox, grid) suportado por todos navegadores modernos
- Manutenção facilitada com design tokens

**Paleta base a implementar**:
- Cores: Tons profissional/sofisticado (参考: azul navy, dourado, branco)
- Tipografia: Serif para headings (elegância), Sans-serif para body (leitura)
- Espaçamento: Sistema de grid tradicional

### Performance

**Decisão**: Imagens otimizadas, lazy loading, CSS crítico inline

**Rationale**: 
- SC-005 define <3s em 3G - requer otimização
- CSS crítico inline elimina render blocking
- Lazy loading de imagens abaixo da dobra

---

*Sem NEEDS CLARIFICATION restantes - especificação auto-suficiente.*