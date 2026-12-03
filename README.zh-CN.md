# omt-loaders（中文说明）

用数学画出来的 React 加载动画：轨道、螺旋、闪电、鸟群……共 33 个，每个都是一个组件，用 [shadcn CLI](https://ui.shadcn.com/docs/cli) 一条命令加进项目，代码归你自己改。

在线画廊与调色：https://loading.onemilliontools.com

```bash
npx shadcn@latest add https://loading.onemilliontools.com/r/arc-ring.json
```

```tsx
import { ArcRing } from "@/components/ui/arc-ring";

<ArcRing size={96} speed={1} c1="#2979FF" c2="#FF9100" />
```

首次安装会自动带上共用的 `canvas-loader` 运行时。也可以手动复制文件，只依赖 React 和 shadcn/ui 项目里已有的 `@/lib/utils` 的 `cn()`。

开发、添加新动画、部署的步骤见 [README.md](README.md)。许可证 MIT：可免费商用、修改、再分发，保留版权声明即可；欢迎（非必须）链接回 onemilliontools.com。
