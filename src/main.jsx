import React from 'react'
import { createRoot } from 'react-dom/client'

import App from './App'
import store from './app/store'
import { Provider } from 'react-redux'

const container = document.getElementById('root')
if (!container) throw new Error('Root element not found')
const root = createRoot(container)

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
)