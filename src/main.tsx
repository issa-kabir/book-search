import App from './App.tsx'
import { theme } from './theme.ts'
import { ThemeProvider } from 'styled-components'
import { GlobalStyle } from './GlobalStyle.ts'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/index.ts'

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <App />
    </ThemeProvider>
  </Provider>
)
