import type { Preview } from '@storybook/react-vite'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { store } from '@/store'

import '../src/app/styles/global.css'

const preview: Preview = {
  decorators: [
    (Story) => (
      <Provider store={store}>
        <MemoryRouter>
          <Story />
        </MemoryRouter>
      </Provider>
    ),
  ],
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        app: { name: 'Фон приложения', value: '#F9FAF7' },
        surface: { name: 'Поверхность (карточка)', value: '#FFFFFF' },
        dark: { name: 'Тёмный', value: '#253017' },
      },
    },
    options: {
      storySort: {
        order: ['Introduction', 'Shared UI', 'Components'],
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'app' },
  },
  tags: ['autodocs'],
}

export default preview
