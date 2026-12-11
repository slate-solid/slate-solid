import { type Component, Loading } from 'solid-js'

import styles from './App.module.css'
import { createRouter } from '@solidjs/router'
import { routes } from './examples/routes'
import { Layout } from './examples/components/layout'

const App: Component = () => {
  const Router = createRouter({routes});

  return (
    <div class={styles.App}>
      <Router>
          {(props) => (
            <Loading>
              <Layout>
                { props.children }
              </Layout>
            </Loading>
          )}
      </Router>
    </div>
  )
}

export default App
