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
      title: "Loaders: free copy-paste loading animations drawn from mathematics",
      description:
        "Free loading animations built from orbits, spirals and lightning. Pick colors and speed, then add one with a single shadcn command or copy the React component. Open source, CC BY 4.0.",
      kicker: "Free · Copy and paste · CC BY 4.0",
      h1: "Loading animations, drawn from mathematics.",
      lead:
        "Orbits, lightning and waves, each one built from a few lines of math. Choose two colors and a speed, then run one shadcn command to add it to your React project.",
      cta: "Browse the gallery",
      ctaLicense: "Attribution and license",
      facts: ["No dependencies", "Canvas and CSS/SVG", "Respects reduced motion"],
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
        "Free for personal and commercial use under CC BY 4.0. Keep the comment at the top of the snippet, or credit the author with a visible link.",
      creditLine: "Credit line",
      related: "More in this category",
      prev: "Previous",
      next: "Next",
      cycle: "Cycle",
      kind: "Type",
    },
    license: {
      title: "License and attribution",
      description: "Every loader is licensed CC BY 4.0. Use it anywhere, keep the credit.",
      h1: "Use them anywhere. Keep the credit.",
      lead: "All loaders on this site are licensed under Creative Commons Attribution 4.0 (CC BY 4.0).",
      sections: [
        { h: "What you can do", p: "Use a loader in personal, client or commercial projects, modify it, and redistribute it, as long as you give credit." },
        { h: "How to credit", p: "The easiest way is to leave the comment block at the top of each snippet in place. If you strip comments when you build, add a visible link such as the credit line below, for example in a footer or an About page." },
        { h: "What it does not cover", p: "The license covers the loader code and its motion. It does not cover the site design. Loaders are provided as is, without warranty." },
        { h: "Accessibility", p: "Canvas loaders pause when off screen and show a still frame when the visitor prefers reduced motion. Add your own visible loading text for screen readers where it matters." },
      ],
      creditH: "Credit line",
    },
    footer: { line: "Free to use with attribution.", made: "Made by onemilliontools.com", tools: "Free online tools" },
    notFound: { h1: "That loader does not exist.", body: "It may have been renamed. The gallery lists everything that is available.", back: "Back to the gallery" },
  },
  zh: {
    htmlLang: "zh-CN",
    brand: "加载动画",
    skip: "跳到正文",
    nav: { gallery: "动画库", license: "授权", main: "onemilliontools.com", theme: "切换浅色与深色", language: "English" },
    home: {
      title: "Loaders：免费可复制的数学之美加载动画",
      description: "用轨道、螺旋和闪电做成的免费加载动画。选好颜色和速度，用一条 shadcn 命令添加，或直接复制 React 组件。开源，CC BY 4.0。",
      kicker: "免费 · 复制即用 · CC BY 4.0",
      h1: "用数学画出来的加载动画。",
      lead: "轨道、闪电、引力波，每一个都由几行数学公式生成。选两种颜色和速度，用一条 shadcn 命令就能加到你的 React 项目里。",
      cta: "浏览动画库",
      ctaLicense: "授权与署名",
      facts: ["无依赖", "Canvas 与 CSS/SVG", "尊重“减少动态效果”"],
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
      attributionBody: "按 CC BY 4.0 免费用于个人与商业项目。请保留代码开头的注释，或用一个可见链接署名作者。",
      creditLine: "署名文字",
      related: "同类动画",
      prev: "上一个",
      next: "下一个",
      cycle: "周期",
      kind: "类型",
    },
    license: {
      title: "授权与署名",
      description: "所有动画均为 CC BY 4.0，可随处使用，请保留署名。",
      h1: "随处可用，请保留署名。",
      lead: "本站所有加载动画均采用知识共享署名 4.0 国际许可协议（CC BY 4.0）。",
      sections: [
        { h: "你可以做什么", p: "可用于个人、客户或商业项目，可以修改和再分发，前提是保留署名。" },
        { h: "如何署名", p: "最简单的做法是保留每段代码开头的注释。如果构建时会去掉注释，请在页脚或“关于”页放一个可见链接，例如下方的署名文字。" },
        { h: "不包含什么", p: "授权范围是动画代码及其运动方式，不包含本站的页面设计。动画按现状提供，不附带任何担保。" },
        { h: "无障碍", p: "Canvas 动画在离开屏幕时会暂停，访客开启“减少动态效果”时会显示静止画面。需要时请为读屏用户另加可见的加载文字。" },
      ],
      creditH: "署名文字",
    },
    footer: { line: "可免费使用，请保留署名。", made: "由 onemilliontools.com 制作", tools: "免费在线工具" },
    notFound: { h1: "没有这个动画。", body: "它可能被改名了，动画库里列出了所有可用的动画。", back: "返回动画库" },
  },
};
