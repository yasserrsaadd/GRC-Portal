import React from 'react'
import Button from './button'

describe('<Button />', () => {
  it('renders', () => {
    // see: https://on.cypress.io/mounting-react
    cy.mount(<Button>test</Button>)
  })
  

  // Check if the button text is correct
  it('the button text is correct', () => {
    cy.mount(<Button>test</Button>)
    cy.get('button').contains('test')
  })


  // Check if the button is clickable
  it('the button is clickable', () => {
    const onClick = cy.stub().as('onClick')
    cy.mount(<Button>test</Button>)
    cy.get('button')
    // Trigger the mouseover event to simulate hover
      .trigger('mouseover')
      // Assert that the cursor CSS property is 'pointer'
      .should('have.css', 'cursor', 'pointer');
  })

  
})