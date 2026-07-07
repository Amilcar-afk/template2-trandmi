# Trandmi — European B2B Brand Showcase

## 1. Project Description
A premium B2B showcase website for Trandmi, a Korean skincare brand distributed exclusively in Europe (France, Germany, Italy, Belgium) through a professional partner network. The site is a lead-generation platform targeting clinics, institutes, and professional distributors — it is NOT a direct e-commerce store. No cart, no checkout, no public pricing. Every page drives visitors toward submitting a quote request.

### Design Direction
Warm, sensorial, wellness-driven aesthetic: cream and warm beige base, soft terracotta/clay accents, deep muted green as grounding colour, warm walnut brown for depth. Humanist serif typography (Lora) paired with a clean warm sans-serif (Work Sans). Soft rounded cards, generous breathing room, botanical/natural-light imagery, and calm slow animations. Inspired by considered skincare houses such as Aesop and Susanne Kaufmann — warm and grounded rather than clinical or editorial.

## 2. Page Structure
- `/` — Home (soft natural-light hero, brand introduction, curated product selection, philosophy strip, warm testimonials, calm CTA)
- `/laboratory` — The Laboratory (narrative R&D story, certifications woven into the text, softly framed video slot)
- `/products` — Products / Range (soft rounded catalog cards, Skincare Pro as warm distinct section)
- `/distribution` — Distribution & Exclusivity (warm territory visual, calm confident prose, partner framing)
- `/professional` — Professional Space (calm utility page, downloadable brochures, B2B FAQ soft accordion)
- `/quote` — Request a Quote (generously spaced warm form, primary conversion page)
- `/contact` — Contact (simple warm page, soft redirect for individual inquiries)
- `*` — 404 Not Found

## 3. Core Features
- [ ] Multi-language support: FR / EN / IT / DE with persistent language switcher
- [ ] Sticky soft header with rounded terracotta CTA button
- [ ] Warm natural-light hero imagery on Home page
- [ ] Soft rounded product catalog with botanical photography
- [ ] "Skincare Pro" as distinct warm section (deeper background tone)
- [ ] Calm, slow scroll-triggered fades and gentle scale animations
- [ ] Quote request form (primary conversion)
- [ ] Contact form
- [ ] Downloadable brochure section in Professional Space
- [ ] B2B FAQ soft accordion
- [ ] SEO-friendly structure across four languages
- [ ] Warm walnut footer

## 4. Data Model Design
No database needed. This is a static showcase website with form submissions handled externally.

## 5. Backend / Third-party Integration Plan
- No Supabase required (static showcase, no user accounts, no database)
- No Shopify (not an e-commerce store)
- No Stripe (no payments)
- Forms: Readdy Form integration for Quote Request and Contact forms

## 6. Development Phase Plan

### Phase 1: Complete Redesign — Warm Sensorial
- Goal: Full visual overhaul from dark-editorial to warm sensorial aesthetic
- Deliverable: New fonts, cream/terracotta/green palette, all 7 pages rebuilt, new shared components, warm copy

### Phase 2: Animations + Polish + PDF Downloads
- Goal: Scroll animations, downloadable brochure, responsive polish, final QA
- Deliverable: Working forms, smooth scroll animations, downloadable PDF section, final review