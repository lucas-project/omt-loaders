import type { Locale } from "./site";

export interface Dict {
  htmlLang: string;
  brand: string;
  skip: string;
  nav: { gallery: string; license: string; main: string; theme: string; language: string };
  home: {
    title: string;
    description: string;
    kicker: string;
    h1: string;
    lead: string;
    cta: string;
    ctaLicense: string;
    facts: string[];
    faqTitle: string;
    faq: { q: string; a: string }[];
    installTitle: string;
    installBody: string;
    galleryTitle: string;
    count: (n: number) => string;
    empty: string;
  };
  bar: { search: string; searchLabel: string; all: string; palette: string; speed: string; reset: string };
  card: { copy: string; copied: string; cycle: string; open: string };
  detail: {
    back: string;
    controls: string;
    color1: string;
    color2: string;
    speed: string;
    size: string;
    background: string;
    bgPaper: string;
    bgWhite: string;
    bgDark: string;
    code: string;
    tabCli: string;
    tabCode: string;
    cliHint: string;
    codeHint: string;
    copyRuntime: string;
    usage: string;
    star: string;
    copy: string;
    copied: string;
    lines: (n: number) => string;
    dependencyFree: string;
    needsJs: string;
    pureCss: string;
    math: string;
    attribution: string;
    attributionBody: string;
    creditLine: string;
    related: string;
    prev: string;
    next: string;
    cycle: string;
    kind: string;
  };
  license: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    sections: { h: string; p: string }[];
    creditH: string;
  };
  footer: { line: string; made: string; tools: string };
  notFound: { h1: string; body: string; back: string };
}

export const DICT: Record<Locale, Dict> = {
  en: {
    htmlLang: "en",
    brand: "Loaders",
    skip: "Skip to content",
    nav: { gallery: "Gallery", license: "License", main: "onemilliontools.com", theme: "Toggle light and dark theme", language: "中文" },
    home: {
      title: "Free React Loading Animations for shadcn/ui | Loaders",
      description:
        "33 open-source React loading animations built from math: orbits, spirals, lightning. Add any with one shadcn command. MIT licensed.",
      kicker: "Free · Open source · MIT",
      h1: "Loading animations, drawn from mathematics.",
      lead:
        "Orbits, lightning and waves, each one built from a few lines of math. Choose two colors and a speed, then run one shadcn command to add it to your React project.",
      cta: "Browse the gallery",
      ctaLicense: "License",
      facts: ["React and shadcn/ui only", "Canvas and CSS/SVG", "Respects reduced motion"],
      installTitle: "Add one in a minute",
      installBody: "Pick an animation, copy its command and run it in a shadcn/ui project. You get a normal React component in components/ui to edit however you like.",
      faqTitle: "Questions",
      faq: [
        { q: "How do I add a loading animation to my React project?", a: "Open any animation, copy the command from the CLI tab and run it in a project that uses shadcn/ui, for example npx shadcn@latest add https://loading.onemilliontools.com/r/arc-ring.json. The component and its small shared runtime land in components/ui and you own the code." },
        { q: "Do I need shadcn/ui or Tailwind?", a: "The files only need React and the cn() helper from @/lib/utils, which every shadcn/ui project has. You can also copy a file by hand into any React or Next.js project and add cn() yourself. The canvas loaders need no CSS framework." },
        { q: "Can I change the colors and speed?", a: "Yes. Every component takes size, speed, c1 and c2 props, and passes other props such as className to its wrapper. The gallery lets you try palettes and speed before you install." },
        { q: "Are they free for commercial use?", a: "Yes. The loaders are open source under the MIT License, so you can use, modify and ship them in commercial projects. Keep the copyright notice in the file." },
        { q: "Will they slow my page down or annoy people who avoid motion?", a: "Canvas loaders pause when they are off screen or the tab is hidden, and draw a still frame when the visitor prefers reduced motion. The three CSS loaders are pure CSS and SVG with no script." },
      ],
      galleryTitle: "Gallery",
      count: (n) => `${n} loader${n === 1 ? "" : "s"}`,
      empty: "Nothing matches that search. Clear it to see every loader.",
    },
    bar: { search: "Search loaders", searchLabel: "Search loaders", all: "All", palette: "Palette", speed: "Speed", reset: "Reset" },
    card: { copy: "Copy command", copied: "Copied", cycle: "cycle", open: "Open" },
    detail: {
      back: "All loaders",
      controls: "Customize",
      color1: "Color 1",
      color2: "Color 2",
      speed: "Speed",
      size: "Size",
      background: "Preview background",
      bgPaper: "Paper",
      bgWhite: "White",
      bgDark: "Dark",
      code: "Code",
      tabCli: "CLI",
      tabCode: "React",
      cliHint: "Run this in a project that already uses shadcn/ui. It adds the component (and the shared runtime) to components/ui.",
      codeHint: "Or copy the file by hand into components/ui. Needs Tailwind-style cn() from @/lib/utils.",
      copyRuntime: "Copy canvas-loader.tsx",
      usage: "Usage",
      star: "Star on GitHub",
      copy: "Copy code",
      copied: "Copied",
      lines: (n) => `${n} lines`,
      dependencyFree: "shadcn/ui and React only",
      needsJs: "Canvas, React component",
      pureCss: "Pure CSS and SVG",
      math: "The math",
      attribution: "Attribution",
      attributionBody:
        "MIT licensed: free for personal and commercial use. Keep the copyright comment at the top of the file. A link back is appreciated, not required.",
      creditLine: "Credit line",
      related: "More in this category",
      prev: "Previous",
      next: "Next",
      cycle: "Cycle",
      kind: "Type",
    },
    license: {
      title: "MIT license for the loaders | Loaders",
      description: "Every loader is MIT licensed. Use it anywhere.",
      h1: "Use them anywhere.",
      lead: "All loaders on this site are open source under the MIT License.",
      sections: [
        { h: "What you can do", p: "Use a loader in personal, client or commercial projects, modify it and redistribute it, as long as the copyright notice stays with the code." },
        { h: "Crediting is optional", p: "Keep the comment block at the top of each file. If you would like to say thanks, link to us somewhere visible, for example with the line below in a footer or an About page." },
        { h: "What it does not cover", p: "The license covers the loader code and its motion. It does not cover the site design. Loaders are provided as is, without warranty, as the MIT License says." },
        { h: "Accessibility", p: "Canvas loaders pause when off screen and show a still frame when the visitor prefers reduced motion. Add your own visible loading text for screen readers where it matters." },
      ],
      creditH: "Credit line",
    },
    footer: { line: "Free and open source, MIT.", made: "Made by onemilliontools.com", tools: "Free online tools" },
    notFound: { h1: "That loader does not exist.", body: "It may have been renamed. The gallery lists everything that is available.", back: "Back to the gallery" },
  },
  zh: {
    htmlLang: "zh-CN",
    brand: "加载动画",
    skip: "跳到正文",
    nav: { gallery: "动画库", license: "授权", main: "onemilliontools.com", theme: "切换浅色与深色", language: "English" },
    home: {
      title: "免费 React 加载动画（shadcn/ui 组件）| Loaders",
      description: "33 个用数学画出的开源 React 加载动画：轨道、螺旋、闪电。一条 shadcn 命令即可添加，MIT 许可。",
      kicker: "免费 · 开源 · MIT",
      h1: "用数学画出来的加载动画。",
      lead: "轨道、闪电、引力波，每一个都由几行数学公式生成。选两种颜色和速度，用一条 shadcn 命令就能加到你的 React 项目里。",
      cta: "浏览动画库",
      ctaLicense: "授权",
      facts: ["只依赖 React 与 shadcn/ui", "Canvas 与 CSS/SVG", "尊重“减少动态效果”"],
      installTitle: "一分钟加到项目里",
      installBody: "选一个动画，复制命令，在 shadcn/ui 项目里运行。你会得到 components/ui 里的一个普通 React 组件，想怎么改都行。",
      faqTitle: "常见问题",
      faq: [
        { q: "怎么把加载动画加到我的 React 项目里？", a: "打开任意一个动画，复制“命令行”标签里的命令，在使用 shadcn/ui 的项目里运行，例如 npx shadcn@latest add https://loading.onemilliontools.com/r/arc-ring.json。组件和一个很小的共用运行时会进入 components/ui，代码归你自己。" },
        { q: "必须用 shadcn/ui 或 Tailwind 吗？", a: "文件只依赖 React 和 @/lib/utils 里的 cn()，这是每个 shadcn/ui 项目都有的。你也可以手动把文件复制进任何 React 或 Next.js 项目，自己补上 cn()。Canvas 动画不需要任何 CSS 框架。" },
        { q: "能改颜色和速度吗？", a: "可以。每个组件都支持 size、speed、c1、c2 属性，其他属性（如 className）会传给外层元素。动画库里可以先试配色和速度再安装。" },
        { q: "可以商用吗？", a: "可以。动画以 MIT 许可证开源，个人和商业项目都能使用、修改和发布，保留文件里的版权声明即可。" },
        { q: "会拖慢页面吗？对不想看动画的人友好吗？", a: "Canvas 动画离开屏幕或标签页隐藏时会暂停，访客开启“减少动态效果”时只显示静止画面。三个 CSS 动画是纯 CSS + SVG，没有脚本。" },
      ],
      galleryTitle: "动画库",
      count: (n) => `${n} 个动画`,
      empty: "没有匹配的动画，清除搜索即可看到全部。",
    },
    bar: { search: "搜索动画", searchLabel: "搜索动画", all: "全部", palette: "配色", speed: "速度", reset: "重置" },
    card: { copy: "复制命令", copied: "已复制", cycle: "周期", open: "查看" },
    detail: {
      back: "全部动画",
      controls: "自定义",
      color1: "颜色 1",
      color2: "颜色 2",
      speed: "速度",
      size: "大小",
      background: "预览背景",
      bgPaper: "米纸",
      bgWhite: "白色",
      bgDark: "深色",
      code: "代码",
      tabCli: "命令行",
      tabCode: "React",
      cliHint: "在已使用 shadcn/ui 的项目里运行，会把组件（和共用运行时）加到 components/ui。",
      codeHint: "也可以手动复制文件到 components/ui，需要 @/lib/utils 里的 cn()。",
      copyRuntime: "复制 canvas-loader.tsx",
      usage: "用法",
      star: "在 GitHub 点星",
      copy: "复制代码",
      copied: "已复制",
      lines: (n) => `${n} 行`,
      dependencyFree: "只依赖 React 与 shadcn/ui",
      needsJs: "Canvas，React 组件",
      pureCss: "纯 CSS + SVG",
      math: "背后的数学",
      attribution: "署名",
      attributionBody: "MIT 许可，免费用于个人与商业项目。请保留文件开头的版权注释；欢迎（非必须）链接回本站。",
      creditLine: "署名文字",
      related: "同类动画",
      prev: "上一个",
      next: "下一个",
      cycle: "周期",
      kind: "类型",
    },
    license: {
      title: "加载动画的 MIT 授权 | Loaders",
      description: "所有动画均为 MIT 许可，可随处使用。",
      h1: "随处可用。",
      lead: "本站所有加载动画均以 MIT 许可证开源。",
      sections: [
        { h: "你可以做什么", p: "可用于个人、客户或商业项目，可以修改和再分发，前提是代码里保留版权声明。" },
        { h: "署名是可选的", p: "请保留每个文件开头的注释。想表示感谢的话，欢迎在页脚或“关于”页放一个链接，例如下方的署名文字。" },
        { h: "不包含什么", p: "授权范围是动画代码及其运动方式，不包含本站的页面设计。动画按现状提供，不附带任何担保（见 MIT 许可证）。" },
        { h: "无障碍", p: "Canvas 动画在离开屏幕时会暂停，访客开启“减少动态效果”时会显示静止画面。需要时请为读屏用户另加可见的加载文字。" },
      ],
      creditH: "署名文字",
    },
    footer: { line: "免费开源，MIT 许可。", made: "由 onemilliontools.com 制作", tools: "免费在线工具" },
    notFound: { h1: "没有这个动画。", body: "它可能被改名了，动画库里列出了所有可用的动画。", back: "返回动画库" },
  },
};
