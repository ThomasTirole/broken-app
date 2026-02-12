describe('SpotFinder App', () => {
  it('Visits the app and shows browse page', () => {
    cy.visit('/')
    cy.contains('ion-title', 'SpotFinder')
  })

  it('Can navigate to favorites tab', () => {
    cy.visit('/')
    cy.contains('ion-tab-button', 'Favoris').click()
    cy.contains('ion-title', 'Mes Favoris')
  })

  it('Can navigate to about tab', () => {
    cy.visit('/')
    cy.contains('ion-tab-button', 'À propos').click()
    cy.contains('ion-title', 'À propos')
  })
})
