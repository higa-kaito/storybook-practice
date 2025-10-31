import type { Preview } from '@storybook/vue3'
import { fn } from '@storybook/test'  // ← 追加
import './preview.css'

const preview: Preview = {
  parameters: {
    // Controls設定
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true, // Controlsパネルをデフォルトで展開
    },

    // 背景設定
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#333333' },
        { name: 'gray', value: '#f0f0f0' },
        { name: 'blue', value: '#e3f2fd' },
      ],
    },

    // レイアウト設定
    layout: 'centered',

    // Actions設定
    actions: {
      argTypesRegex: '^on[A-Z].*', // onXxx形式を自動検出
    },

    // ビューポート設定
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
          styles: { width: '1920px', height: '1080px' },
        },
      },
    },

    // ドキュメント設定
    docs: {
      toc: true, // 目次を表示
    },
  },

  args: {
    // onClick: fn(),
    // onChange: fn(),
    // onInput: fn(),
    // onSubmit: fn(),
    // onHover: fn(),
    // onFocus: fn(),
    // onBlur: fn(),
  },

  // グローバルDecorators
  decorators: [
    (story) => ({
      components: { story },
      template: '<div style="margin: 2em;"><story /></div>',
    }),
  ],

  // グローバルargTypes(すべてのコンポーネントに適用)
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
}

export default preview