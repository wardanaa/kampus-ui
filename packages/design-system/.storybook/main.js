/** @type {import('@storybook/web-components-vite').StorybookConfig} */
const config = {
  framework: '@storybook/web-components-vite',
  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(js|mjs)'
  ],
  addons: [
    '@storybook/addon-docs'
  ]
};

export default config;