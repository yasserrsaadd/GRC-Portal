import React from 'react'
import Button from '../../components/common/button/button'

describe('<Button />', () => {
  it('renders', () => {
    // see: https://on.cypress.io/mounting-react
    cy.mount(<Button>Test Button</Button>)
  })
})