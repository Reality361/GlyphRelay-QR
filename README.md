# GlyphRelay QR

**用屏幕播放二维码帧，让摄像头接收并还原文件。**

GlyphRelay QR 是一个浏览器端的光学传输演示。发送端读取文件，将数据编码成循环播放的二维码序列，也可以导出为 GIF。接收端通过摄像头读取帧，在浏览器里重组文件，并提供下载。

![由 GlyphRelay QR 导出的演示二维码动图](demo/qr-sample.gif)

[查看发送界面](screenshots/send.png) · [查看接收界面](screenshots/receive.png) · [对照原始样本文本](demo/sample.txt)

## 从发送到接收

```mermaid
flowchart LR
    A["文件与文件名"] --> B["分块并生成喷泉码"]
    B --> C["实时 QR 帧或 GIF"]
    C --> D["摄像头识别 QR 帧"]
    D --> E["Web Worker 解码"]
    E --> F["预览与下载文件"]
```

- **发送。** 选择文件后，可调整每块大小和播放速度。GIF 导出支持按块数倍数或指定帧数生成，也可以调整帧率和分辨率。
- **接收。** 摄像头读取二维码，页面去除重复帧，Web Worker 使用 Luby Transform 累积可解码的块。得到足够的帧后，页面恢复原始文件字节和文件名。
- **校验。** 导出前使用同一套解码器核对序列能否找回原始字节。实际扫读速度受码的密度、屏幕亮度、对焦和帧率影响。

## 本地运行

建议使用 Node.js 22 或 24，以及项目锁定的 pnpm 10.7.1。在仓库根目录执行以下命令。 [Nuxt 本地运行环境](https://nuxt.com/docs/3.x/getting-started/installation)

```sh
npm install -g pnpm@10.7.1
pnpm install --frozen-lockfile
pnpm run dev
```

打开 [本地发送页](http://localhost:3000/)。桌面可以用 **Send** 播放二维码，在手机或另一台设备的 **Receive** 页面允许摄像头访问，再对准显示二维码的屏幕。跨设备打开接收页面时，请使用可由接收设备访问的 HTTPS 地址。 [浏览器摄像头权限说明](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia#privacy_and_security)

### 复现 GIF 演示

1. 在发送端选择一个小文件，展开 **Save QR sequence as GIF**，然后选择 **Export GIF**。
2. 在另一块屏幕上循环播放 GIF。也可以直接用仓库里的样例 GIF，把图像保持原比例。
3. 打开 **Receive**，将摄像头对准动图。出现 **Download as file** 后保存文件。仓库样例应恢复为 `光帧演示.txt`，可与样本文本逐字节对照。

## 构建与验证

```sh
pnpm run build
pnpm run start
```

```sh
pnpm run stub
pnpm run test --run
pnpm run typecheck
```

`app/` 包含发送端、接收端和解码 Worker。`utils/` 包含 GIF 导出和数据处理。`packages/` 保留原项目的喷泉码库、二维码渲染库和终端 CLI。包目录中的文档介绍对应的上游组件。

## 来源与许可

基于 Qrs 项目的 MIT 源码整理。本版本更新了品牌和演示文档，修复 Unicode 文件名传输，并让收到的网页链接由接收者点击打开。保留原始作者署名和许可。 [Qrs 上游仓库](https://github.com/qifi-dev/qrs) · [MIT 许可证](LICENSE)
