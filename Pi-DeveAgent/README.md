# 派天启 · 产品网站

[打开官网](https://deveuper.github.io/Pi-DeveAgent/) · [1.0.35 更新说明](../release-notes/pai-tianqi-1.0.35.md) · [1.0.34 更新说明](../release-notes/pai-tianqi-1.0.34.md) · [1.0.33 更新说明](../release-notes/pai-tianqi-1.0.33.md) · [Windows 安装包和便携版](https://github.com/deveuper/Tianqi/releases/tag/v1.0.35) · [桌面与扩展源码](https://github.com/deveuper/Tianqi)

Windows 程序未签名。核对相应的 SHA-256，再安装或解压到新空目录。请保留旧目录和其中的 data，新版不会自动迁移账号、密钥或会话。

受管 Windows 版本机使用随包 Pi，设置会拒绝外部 Pi 路径覆盖，仍可清空旧值。WSL 仍可切换。支持自定义路径的非受管版也可更换 Pi 来源。切换后「关于」会按当前来源读取版本。

首页的「Boss 跨软件协作」分三步演示如何准备、交接和查看结果。实际操作时，在桌面端的多人菜单里开启 Boss，发送 `/boss status` 查看可用工具。使用外部助手需要用户自己安装和配置对应的 CLI。

独立静态网站，默认简体中文，第二语言为英文，另有繁体中文、日、韩、法、德、西、葡、意、俄、阿、印地、印尼、越，共 15 种介绍语言。**软件本身目前只支持简体中文和英文。**

打开 `index.html` 可预览产品页面。根入口和历史发行说明由 GitHub Pages 将仓库中的 Markdown 转成 HTML，直接打开本地网页不会生成这些页面。产品页没有外部字体、分析服务或额外依赖。

- `product.js` 指定下载、源码与反馈地址。发布前核对安装包、便携版及各自的 `.sha256`。关闭 `publicDownloadVerified` 或两份文件版本不符时，下载按钮回到发行入口，页面隐藏校验文件。
- `locales.js` 提供十五种语言的导航、功能和下载提示。技术说明和上游明细用中文或英文，历史 Markdown 用中文。`?lang=en&theme=dark` 可直接指定语言和网页明暗，切换保留当前锚点。
- [鸣谢与具体参考来源](https://deveuper.github.io/Pi-DeveAgent/references.html)和[派天启待审核的方案](https://deveuper.github.io/Pi-DeveAgent/references.html#review)共用 `app.js` 中的来源与研究记录。旧链接 `acknowledgements.html` 保留相同内容。待审核仅指派天启自身的研究进度。
- `assets/workspace-*.png`、`assets/moa-settings.png`：实际桌面拍摄，使用独立演示配置，无个人模型、会话或认证信息。
- 网页只提供独立的明暗切换。十二个颜色按钮只切换软件的真实截图，不改变网页颜色，也不会写入用户的软件设置。
- 浏览动效由网页本身实现：首屏进入、滚动联动的软件窗口、阅读进度、能力卡逐项展开、架构连线及配色切换。没有 GIF 播放区；减少动画时显示完整静态内容，不使用外部动效库。
- `node check-site.mjs` 校验十五种文案、截图完整性、更新入口和公告。交互与响应式布局还需在浏览器中实际验证。

发布整套软件时须保留源码中适用的 `LICENSE`、版权声明和第三方 notices。本目录不会改写任何现有许可，也不声称所有参考项目均采用相同许可。参考来源不表示原项目为本产品背书。

网站已提供 15 种翻译，但不是经母语专业译者逐字审核的商业本地化版本；发布前可继续校对。
