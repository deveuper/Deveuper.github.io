# 派天启 1.0.35 · 工具计数与环境切换

Windows x64 · 随包官方 Pi 1.7.0

[产品主页](https://deveuper.github.io/Pi-DeveAgent/) · [安装版、便携版和校验文件](https://github.com/deveuper/Tianqi/releases/tag/v1.0.35) · [本版源码](https://github.com/deveuper/Tianqi/tree/v1.0.35) · [反馈问题](https://github.com/deveuper/Tianqi/issues)

## 本次修复

- **折叠后工具调用次数偏少**　以前，同一组里的多次调用只计一次。现在折叠摘要会把各组的调用次数相加，展开后仍可逐条查看。这项改动只影响界面计数，不能用来推算模型费用。
- **拒绝无效的本机路径覆盖**　受管 Windows 版在本机运行时一直使用随包 Pi。旧版设置可能误存外部 Pi 路径，让人误以为已经换了运行时。现在会拒绝保存这种覆盖设置。若旧配置里已有外部路径，可清空旧值。已配置的 WSL 环境仍支持对应发行版和用户的 Linux 路径。保存路径时会拒绝混用 Windows 命令或其他 WSL 环境的地址。
- **切换环境后重新读取版本**　切换 WSL 环境，或在支持自定义路径的非受管版中更换 Pi 路径后，「关于」会重新读取所选环境的版本。旧环境的查询即使晚到，也不会覆盖新环境的结果。

### 长会话复测

我们参照 [PiDeck #700](https://github.com/ayuayue/PiDeck/issues/700)，在派天启 1.0.34 的 Windows 发行包中用合成长会话检查历史记录。复测发现了工具计数偏低的问题，未复现自动跳到底部的现象。1.0.35 修正了计数。长会话的滚动与分页行为仍需更多样本验证。

## 沿用 1.0.34 的改进

- 默认受管安装缺少检测缓存时，更新页会显示核心版本和“尚未检测”。打开「设置 → 更新」可一键检测环境。显示版本不会把 CLI 标为已安装，也不会触发自动升级。
- 启用用量自动刷新并打开面板后，按设置持续查询。间隔为 0 时不轮询，失败时不连续快速重试。
- 导入模型支持更多输入和输出上限字段。遇到异常值会继续查找有效值，Gemini 单独声明的两项上限会分别保留。
- 手动运行定时任务后，可区分已排队与已跳过。排队表示请求已受理，执行结果请查看任务记录。操作过程中会防止重复点击。
- 退出时取消受管内置扩展和技能的只读上游检查。模拟慢解析时已验证这个处理方式，其他退出延迟仍可能发生。

[查看 1.0.34 完整说明与相关参考提交](https://deveuper.github.io/release-notes/pai-tianqi-1.0.34.html)

## 安装或换版

**Windows 安装程序和便携版均未签名。** 请从[本项目发行页](https://github.com/deveuper/Tianqi/releases/tag/v1.0.35)下载所选文件和同名 `.sha256`。在下载目录打开 PowerShell，运行对应的一行命令，核对完整的 SHA-256。若不一致，请停止安装。文件校验不能代替发布者签名。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\Pai-Tianqi-1.0.35-win-x64-Setup.exe
Get-FileHash -Algorithm SHA256 -LiteralPath .\Pai-Tianqi-1.0.35-win-x64.zip
```

退出旧版并等待进程结束，保留旧目录和其中的 `data`。安装到新的空目录，或将 ZIP 完整解压到新的空目录，双击根目录的 `Pi DeveAgent.exe`。新目录使用独立配置，不会自动迁移账号、密钥或会话。需要回到原有会话时，先关闭新版，再从旧目录启动。

## 来源与验证范围

桌面源码基于 [ayuayue/PiDeck](https://github.com/ayuayue/PiDeck)，使用独立运行的 [官方 Pi](https://github.com/earendil-works/pi)。本版沿用上一次的 18 个仓库、21 个分支的调研记录。上游采样截至北京时间 2026 年 12 月 12 日 23:30 前，实际发布时间以 GitHub Release 为准。

随包 Pi 保持 1.7.0。外部 CLI 接收任务后突然断电，重试能否避免重复执行仍待验证。长期缓存命中和实际费用需要对照供应商账单。

[鸣谢与参考来源](https://deveuper.github.io/Pi-DeveAgent/references.html) · [派天启待审核的方案](https://deveuper.github.io/Pi-DeveAgent/references.html#review) · [更多版本记录](https://deveuper.github.io/Pi-DeveAgent/#release)
