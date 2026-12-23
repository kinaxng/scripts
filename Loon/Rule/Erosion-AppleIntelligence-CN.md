# Erosion 国行 Apple 智能与来电询问 · Loon

由用户提供的 Erosion-AppleIntelligence-CN.sgmodule 转换。保留所有 33 条域名规则的匹配类型、域名及原策略，不扩展域名、不增加脚本或 MITM。

## 推荐：一体化插件

安装 [Erosion-AppleIntelligence-CN.lpx](../Plugin/Erosion-AppleIntelligence-CN.lpx)，启用后将插件的代理策略选择为已有的 AI 策略组。该插件内置全部 33 条规则和真实 IP 设置，不需要额外启用下文的两个 LSR 订阅或 RealIP 插件。请在插件方案与分体方案之间二选一。

原始模块中的 AI 策略映射为 Loon 插件的 PROXY 占位策略，由用户在 Loon 中绑定实际代理组；DIRECT 规则保持不变。原始模块建议 AI 策略组选用支持 UDP/QUIC 的合适美区节点。

- Raw 地址（仅在 Loon 获得访问权限或镜像可访问时）：https://raw.githubusercontent.com/kinaxng/scripts/main/Loon/Plugin/Erosion-AppleIntelligence-CN.lpx
- 私有仓库可以在 GitHub 登录后下载文件并导入。

## 备用：分体规则集

Loon 远程规则文件不在单条规则中写入策略。需要分别订阅以下两个规则集并绑定策略：

| 规则集 | 策略 | 规则数 |
|---|---|---:|
| Erosion-AppleIntelligence-CN-DIRECT.lsr | DIRECT | 5 |
| Erosion-AppleIntelligence-CN-AI.lsr | AI（或对应的实际 AI 策略组） | 28 |

在主配置的现有 [Remote Rule] 区段追加（仅在 URL 可被 Loon 访问时使用）：

```ini
https://raw.githubusercontent.com/kinaxng/scripts/main/Loon/Rule/Erosion-AppleIntelligence-CN-DIRECT.lsr,policy=DIRECT,tag=Erosion-Siri-DIRECT,enabled=true
https://raw.githubusercontent.com/kinaxng/scripts/main/Loon/Rule/Erosion-AppleIntelligence-CN-AI.lsr,policy=AI,tag=Erosion-AppleIntelligence-AI,enabled=true
```

将两条订阅置于可能匹配相同域名的其他订阅之前。注意本地规则和插件规则的优先级可能高于订阅规则；若已有覆盖 Apple、OpenAI 等域名的规则，须检查请求记录并调整冲突。AI 策略组需已存在，原模块建议使用支持 UDP/QUIC 的合适美区节点。

仓库目前为私有，未授权的裸 Raw URL 不能保证被 Loon 获取。可通过已登录的 GitHub 获取文件后用本地规则导入，或部署到自己控制的可访问订阅服务；不要在公开配置中嵌入 GitHub 访问令牌。

## 分体方案的真实 IP 配置（仅使用 LSR 时必读）

LSR 无法设置 General 参数。两份规则集之外，启用配套的 [RealIP 插件](../Plugin/Erosion-AppleIntelligence-CN-RealIP.lpx)，或把以下值合并追加到 Loon 主配置的既有 [General] 字段中（不要覆盖原有配置）：

```ini
skip-proxy = guzzoni.apple.com
real-ip = guzzoni.apple.com, *.guzzoni.apple.com, *.siri.apple.com
```

二选一即可。skip-proxy 仅绕过系统 HTTP 代理，不等于绕过 TUN；DIRECT 规则仍必须绑定 DIRECT。real-ip 指定域名返回真实 IP 而非 Fake IP。

## 验证

静态转换：原始 33 条规则全部保留（DIRECT 5、AI 28），无重复，无额外规则。Apple Intelligence 能否在具体设备、帐号、系统版本与网络条件下正常使用仍需真机测试。
