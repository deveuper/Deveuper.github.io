# 派天启 1.0.33 · 更新检查与语音修复

2026 年 12 月 12 日 · Windows x64 · 随包官方 Pi 1.7.0

[产品主页](https://deveuper.github.io/Pi-DeveAgent/) · [安装版、便携版和校验文件](https://github.com/deveuper/Tianqi/releases/tag/v1.0.33) · [本版源码](https://github.com/deveuper/Tianqi/tree/v1.0.33) · [反馈问题](https://github.com/deveuper/Tianqi/issues)

## 相比 1.0.32 有哪些变化

- **查找新版**　在「设置 → 更新」选择「查看 GitHub 发行版」，可直接打开 Tianqi 的发行页。原有本地版本记录入口继续保留。安装目录里的 `检查桌面更新.cmd` 只查询版本，不会自动下载安装或替换文件。
- **保护内置资源**　此前受管版仍可从另一处扩展管理入口请求应用远程更新，可能覆盖本地适配。如今受管内置扩展和技能只提供上游比对与本地恢复，主进程也拦截直接远程覆盖。此限制只针对受管内置资源。
- **修复语音误识别**　旧版离线模型遇到全零录音也可能返回文字。现在全部 PCM 样本都为零时直接返回空文本。只要有一个非零样本，仍会送去识别。这个修复不涉及背景噪声过滤。
- **修复冷启动后 Pi 版本一直空白**　此前启动时查询命令行版本可能超时，导致「关于」和「设置」里的 Pi 版本直到重启才恢复。默认受管安装现在直接读取已校验的当前 Pi 运行时版本，不再依赖启动时的命令行查询，也不会缓存空结果。WSL 和自定义路径仍单独探测，命令行是否可用也会独立检查。
- **修复资源搜索配置路径**　搜索扩展只从宿主明确指定的配置目录读取可选代理设置，移除了开发机路径回退。
- **补充公开源码**　新增[本地语音、资源搜索和 Windows 操作授权的适配源码](https://github.com/deveuper/Tianqi/tree/v1.0.33/packages)及测试。运行所需的模型、原生库和 Windows-MCP 服务另行提供，单独构建桌面壳无法得到完整的发行包。

Boss 跨软件交接与 MoA 复核已在此前版本提供。接收任务的外部 CLI 仍需自行安装并配置账号。用法见 [1.0.32 发行说明](https://deveuper.github.io/release-notes/pai-tianqi-1.0.32.html)。

## 下载前请留意

**安装程序和便携版均未进行 Windows 代码签名。** Windows 可能提示发布者未知。请从本项目发行页下载所选文件与对应的 `.sha256`，在下载目录中运行下面对应的一行 PowerShell 命令，并对照文件中的完整散列。若不一致，请停止安装。散列只能用于比对文件内容，无法证明签名者身份。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\Pai-Tianqi-1.0.33-win-x64-Setup.exe
Get-FileHash -Algorithm SHA256 -LiteralPath .\Pai-Tianqi-1.0.33-win-x64.zip
```

退出旧版，保留原安装目录和其中的 `data`。安装到一个新的空目录，或将 ZIP 完整解压到新的空目录，双击根目录的 `Pi DeveAgent.exe`。新目录使用独立配置，不会自动迁移账号、密钥或会话。需要回到原有会话时，先关闭新版，再从旧目录启动。

## 已知限制与待验证事项

- 受管版需要手动换版。离线时可查本地记录，访问 GitHub 和查询新版本需要网络。
- **部分旧配置下看不到 Pi 版本**　如果配置里标记了“已检测环境”，却缺少检测记录，更新页可能一直显示“检查 pi CLI 是否可用”。在「设置 → 系统设置 → 开发设置」点击「检测环境」，再回到「更新」查看。已在 Windows 安装版复现并验证这个处理办法。全新安装能正常显示 Pi 1.7.0。
- 测试时有一次从更新页退出超过 15 秒，复测约 13 秒后正常退出。原因仍待定位。切换版本前，请等待原进程结束。
- 如果外部 CLI 刚接收任务就发生断电，重试是否会重复执行尚未验证。请先查看接收方的原生会话。
- 长期缓存命中、付费模型效果和真实账单仍待核对。各工具上报的用量口径不同，本地文件大小不能用来推算节省金额。
- 全零录音已覆盖，真实麦克风、环境噪声和日常转写准确率仍需分开测试。

## 来源与后续研究

感谢 [官方 Pi](https://github.com/earendil-works/pi) 提供独立运行时，[ayuayue/PiDeck](https://github.com/ayuayue/PiDeck) 提供桌面源码基础，[nicobailon/pi-subagents](https://github.com/nicobailon/pi-subagents) 提供子任务运行时。语音识别使用 [SenseVoice](https://github.com/FunAudioLLM/SenseVoice) 的 [ONNX 版](https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17)，模型另遵循 [FunASR 模型条款](https://github.com/modelscope/FunASR?tab=readme-ov-file#license)。

[查看具体参考内容与鸣谢](https://deveuper.github.io/Pi-DeveAgent/references.html) · [派天启待审核的方案](https://deveuper.github.io/Pi-DeveAgent/references.html#review) · [更多版本记录](https://deveuper.github.io/Pi-DeveAgent/#release)
