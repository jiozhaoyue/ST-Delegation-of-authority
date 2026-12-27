import { defineConfig } from 'vitepress';

export default defineConfig({
  base: '/ST-Delegation-of-authority/',
  cleanUrls: true,
  ignoreDeadLinks: true,
  rewrites: {
    'index.en.md': 'en/index.md',
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'ST-Delegation-of-authority',
      description: 'SillyTavern 权限委派与托管认证服务文档站',
      themeConfig: {
        nav: [{ text: '首页', link: '/' }, { text: 'GitHub', link: 'https://github.com/jiozhaoyue/ST-Delegation-of-authority' }],
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      title: 'ST-Delegation-of-authority',
      description: 'SillyTavern delegation of authority & managed auth service documentation',
      themeConfig: {
        nav: [{ text: 'Home', link: '/en/' }, { text: 'GitHub', link: 'https://github.com/jiozhaoyue/ST-Delegation-of-authority' }],
      },
    },
  },
  themeConfig: {
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/jiozhaoyue/ST-Delegation-of-authority' }],
  },
});
