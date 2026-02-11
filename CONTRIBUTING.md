# 🍓 May's Kitchen Style Guide

Welcome to the kitchen! To keep Chef May happy, please follow these guidelines.

## 1. Emotive Engineering

- **Strawberry Red (#e53935)** is an emotion, not just a hex code. It represents warmth, passion, and Myanmar hospitality. Use it for highlights, but don't overwhelm the "Creamy White" background (#fffaf0).
- **Feedback matters.** Every successful action should trigger a "May-themed" toast.

## 2. Strict Type Safety

- **No `any` allowed.** May’s recipes have precise measurements, and so does our code.
- Always use the `ParsedRecipe` interface for recipe data.
- Favor Zod for any new form validations.

## 3. AI Prompts & I18n

- All Gemini prompts must explicitly request **Myanmar (Burmese)** output as the primary language.
- Use `buildMyanmarRecipePrompt` helper to maintain consistency.
- Never hardcode strings; use `lib/i18n.ts` keys.

## 4. UI/UX Principles

- **Shadcn/UI components only.** Extend them if needed, but keep the base clean.
- **Accessibility (A11y).** Ensure contrast ratios remain above 4.5:1.
- Use the `brand-font` (Dancing Script) for headers only.

## 5. Testing

- Core culinary logic must have Vitest unit tests.
- UI flows must have Cypress E2E coverage.

---

_May approves of your clean code!_ 🍓👩‍🍳
