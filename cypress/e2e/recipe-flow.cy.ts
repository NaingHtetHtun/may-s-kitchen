// Fix: Use declare to define Cypress globals because the type definition file for 'cypress' cannot be found in this environment.
/* eslint-disable @typescript-eslint/no-explicit-any */
declare const describe: any;
declare const it: any;
declare const beforeEach: any;
declare const cy: any;

describe("May's Kitchen - Recipe Flow", () => {
  beforeEach(() => {
    // Intercept Gemini API calls to ensure stable tests
    cy.intercept('POST', '**/models/gemini-3-flash-preview:generateContent*', {
      statusCode: 200,
      body: {
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    title: "May's Special Ginger Chicken",
                    description: 'A warming Myanmar-fusion delight.',
                    ingredients: ['Chicken', 'Ginger', 'Garlic'],
                    instructions: ['Chop ginger', 'Fry chicken', 'Mix well'],
                    prepTime: '15 mins',
                    cookTime: '20 mins',
                    servings: 2,
                    difficulty: 'Easy',
                    nutrition: { calories: '350', protein: '30g', carbs: '10g', fat: '15g' },
                    maysTip: 'Add a splash of lime for extra zing! 🍓',
                  }),
                },
              ],
            },
          },
        ],
      },
    }).as('generateRecipe');

    cy.visit('/');
  });

  it('generates a recipe and allows copying', () => {
    // Enter ingredients
    cy.get('textarea').type('ကြက်သား, ချင်း, ကြက်သွန်ဖြူ');

    // Submit form
    cy.contains('May’s Cooking Magic').click();

    // Wait for API and verify loading state
    cy.contains('May is crafting your masterpiece').should('be.visible');
    cy.wait('@generateRecipe');

    // Verify recipe content
    cy.contains("May's Special Ginger Chicken").should('be.visible');
    cy.contains('350').should('be.visible');

    // Test copy functionality
    cy.get('button[title="Copy Text"]').first().click();
    cy.contains('Copied to clipboard').should('be.visible');

    // Test May's Wisdom float
    cy.contains("May's Wisdom").should('be.visible');
  });

  it('validates ingredient length', () => {
    cy.get('textarea').type('a');
    cy.contains('May’s Cooking Magic').should('be.disabled');
  });
});
