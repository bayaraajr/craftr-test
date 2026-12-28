import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App.jsx'

const menus = ['menu1', 'menu2', 'menu3']

function Location() {
  return <output data-testid="location">{useLocation().pathname}</output>
}

function renderAt(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <Location />
    </MemoryRouter>,
  )
}

const heading = () => screen.getByRole('heading', { level: 1 }).textContent
const pathname = () => screen.getByTestId('location').textContent
const activeLinks = () =>
  screen
    .getAllByRole('link')
    .filter((link) => link.getAttribute('aria-current') === 'page')
    .map((link) => link.textContent)

afterEach(cleanup)

describe('App', () => {
  it('shows the greeting on the home page with no active menu link', () => {
    renderAt('/')

    expect(heading()).toBe('Hello, World!')
    expect(activeLinks()).toEqual([])
  })

  it('links to every menu page', () => {
    renderAt('/')

    const links = screen.getAllByRole('link')
    expect(links.map((link) => link.textContent)).toEqual(menus)
    expect(links.map((link) => link.getAttribute('href'))).toEqual(menus.map((menu) => `/${menu}`))
  })

  it.each(menus)('shows %s and marks only its link as active', (menu) => {
    renderAt(`/${menu}`)

    expect(heading()).toBe(menu)
    expect(activeLinks()).toEqual([menu])
  })

  it('changes page when a menu link is clicked', () => {
    renderAt('/menu1')

    fireEvent.click(screen.getByRole('link', { name: 'menu2' }))

    expect(pathname()).toBe('/menu2')
    expect(heading()).toBe('menu2')
    expect(activeLinks()).toEqual(['menu2'])
  })

  it('redirects unknown paths to the home page', () => {
    renderAt('/unknown')

    expect(pathname()).toBe('/')
    expect(heading()).toBe('Hello, World!')
  })
})
