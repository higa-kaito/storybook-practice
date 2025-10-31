import type { Preview } from '@storybook/vue3'
import { fn } from '@storybook/test'
import { initialize, mswLoader } from 'msw-storybook-addon'  // ← 追加
import './preview.css'
import { createMemoryHistory, createRouter } from 'vue-router'  // ← 追加
import { setup } from '@storybook/vue3'  // ← 追加

// MSWを初期化
initialize()

// Vue Routerをグローバルに設定
setup((app) => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div>Home</div>' } },
      { path: '/about', component: { template: '<div>About</div>' } },
      { path: '/users', component: { template: '<div>Users</div>' } },
      { path: '/users/:id', component: { template: '<div>User Detail</div>' } },
      { path: '/users/:id/edit', component: { template: '<div>Edit User</div>' } },
      { path: '/contact', component: { template: '<div>Contact</div>' } },
    ],
  })

  app.use(router)
})

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#333333' },
        { name: 'gray', value: '#f0f0f0' },
        { name: 'blue', value: '#e3f2fd' },
      ],
    },
    layout: 'centered',
    actions: {
      argTypesRegex: '^on[A-Z].*',
    },
    viewport: {
      viewports: {
        mobile: {
          name: 'Mobile (375px)',
          styles: { width: '375px', height: '667px' },
        },
        tablet: {
          name: 'Tablet (768px)',
          styles: { width: '768px', height: '1024px' },
        },
        desktop: {
          name: 'Desktop (1920px)',
          styles: { width: '1920px', height: '1920px' },
        },
      },
    },
    docs: {
      toc: true,
    },
  },

  args: {
    onClick: fn(),
    onChange: fn(),
    onInput: fn(),
    onSubmit: fn(),
    onHover: fn(),
    onFocus: fn(),
    onBlur: fn(),
    onMouseEnter: fn(),
    onMouseLeave: fn(),
  },

  decorators: [
    (story) => ({
      components: { story },
      template: '<div style="margin: 2em;"><story /></div>',
    }),
  ],

  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },

  // MSWのローダーを追加
  loaders: [mswLoader],
}

export default preview