# 派天启 1.0.34 · 环境检测与用量刷新

Windows x64 · 随包官方 Pi 1.7.0

[产品主页](https://deveuper.github.io/Pi-DeveAgent/) · [安装版、便携版和校验文件](https://github.com/deveuper/Tianqi/releases/tag/v1.0.34) · [本版源码](https://github.com/deveuper/Tianqi/tree/v1.0.34) · [反馈问题](https://github.com/deveuper/Tianqi/issues)

## 相比 1.0.33 有哪些变化

- **在更新页检测环境**　过去部分旧配置标记了“已检测”，却没有保存检测结果，更新页可能一直提示检查 Pi。现在默认受管安装在缺少缓存时会显示已校验的 Pi 核心版本，并提示“尚未检测”。打开「设置 → 更新」，点击「检测环境」即可检查命令行是否可用。显示核心版本不会将 CLI 标为已安装，也不会启动自动升级。WSL 和自定义路径仍需单独检测。
- **减少退出时的等待**　受管内置扩展和技能使用单独的网络会话比对上游。退出时会取消仍在进行的只读检查。模拟慢解析时验证了这一改动，其他原因造成的退出延迟仍可能发生。
- **恢复用量面板的持续刷新**　修复自动刷新一次后就停止的问题。启用自动刷新并保持面板打开，即可按设定的间隔持续查询。间隔为 0 时不轮询，查询失败时也不会连续快速重试。
- **识别更多模型上限**　导入供应商模型时，新增识别 `max_completion_tokens`、`output_token_limit` 和 `input_token_limit` 等字段。遇到异常的上限值，会继续查找后面的有效值。Gemini 单独声明的输入与输出上限会分别保留。
- **区分定时任务的操作结果**　手动运行后，界面会区分任务已进入队列还是已跳过。排队只表示请求已受理，执行结果请查看任务记录。操作处理中会阻止重复点击。

## 安装或换版

**Windows 安装程序和便携版均未签名。** 请从[本项目发行页](https://github.com/deveuper/Tianqi/releases/tag/v1.0.34)下载所选文件和同名 `.sha256`。在下载目录打开 PowerShell，运行对应的一行命令，核对完整的 SHA-256。若不一致，请停止安装。文件校验不能代替发布者签名。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\Pai-Tianqi-1.0.34-win-x64-Setup.exe
Get-FileHash -Algorithm SHA256 -LiteralPath .\Pai-Tianqi-1.0.34-win-x64.zip
```

退出旧版并等待进程结束，保留旧目录和其中的 `data`。安装到新的空目录，或将 ZIP 完整解压到新的空目录，双击根目录的 `Pi DeveAgent.exe`。新目录使用独立配置，不会自动迁移账号、密钥或会话。需要回到原有会话时，先关闭新版，再从旧目录启动。

## 源码与设计参考

派天启基于 [ayuayue/PiDeck](https://github.com/ayuayue/PiDeck) 的桌面源码开发，使用独立运行的 [官方 Pi](https://github.com/earendil-works/pi)。本版对照 PiDeck 开发分支的[用量刷新逻辑](https://github.com/ayuayue/PiDeck/commit/8f17e7889c9cce98df27147b668ec92c62674b8e)、[模型上限解析](https://github.com/ayuayue/PiDeck/commit/2802899c0f26bcc2514d62cdf83bedc992d7c50b)和[定时任务交互](https://github.com/ayuayue/PiDeck/commit/ad5b8f254b505c0809020f15a5e1c3c3a38b5484)，结合派天启的设置与任务状态进行适配。

上游采样截至北京时间 2026 年 12 月 12 日 23:30 前，实际发布时间以 GitHub Release 为准。本轮核对了 18 个仓库的 21 个分支。PiDeck 的这三处参考来自 [dev 分支的提交记录](https://github.com/ayuayue/PiDeck/compare/cc4f4156524a5a16f7d21dde7201cd44e3364481...1d5ed25e0da19ab7d26dc16c5d856251405cc1c3)。随包 Pi 保持 1.7.0，上游版本号与派天启版本号各自独立。

## 仍需验证

外部 CLI 接收任务后突然断电，重试能否避免重复执行仍待验证。长期缓存命中和实际费用也需要对照供应商账单。用量面板的刷新频率只影响查询时机。

[鸣谢与参考来源](https://deveuper.github.io/Pi-DeveAgent/references.html) · [派天启待审核的方案](https://deveuper.github.io/Pi-DeveAgent/references.html#review) · [1.0.33 更新说明](https://deveuper.github.io/release-notes/pai-tianqi-1.0.33.html) · [更多版本记录](https://deveuper.github.io/Pi-DeveAgent/#release)
