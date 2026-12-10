import type { Component } from 'solid-js'

import styles from './App.module.css'
import { createRouter } from '@solidjs/router'
import { routes } from './examples/routes'

const App: Component = () => {
  const Router = createRouter({routes});

  return (
    <div class={styles.App}>
      <Router>
        {(props) => props.children }
      </Router>
    </div>
  )
}

export default App
