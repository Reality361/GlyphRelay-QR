# GlyphRelay QR

**Transfer a file by playing animated QR codes on one screen and scanning them with a camera.**

GlyphRelay QR runs in the browser. The sender encodes a file as a looping sequence of QR frames and can export the sequence as a GIF. The receiver scans the frames, rebuilds the file, and offers it for download.

![Animated QR sample exported from GlyphRelay QR](demo/qr-sample.gif)

[Original sample text](demo/sample.txt)

## Screenshots

| Send | Receive |
| --- | --- |
| ![Send page with GIF export settings and a QR frame preview](screenshots/send.png) | ![Receive page showing the reconstructed text and download button](screenshots/receive.png) |

## How the transfer works

```mermaid
flowchart LR
    A["File and filename"] --> B["Split into blocks and apply fountain coding"]
    B --> C["Live QR frames or GIF"]
    C --> D["Scan QR frames with a camera"]
    D --> E["Decode in a Web Worker"]
    E --> F["Preview and download the file"]
```

- **Send.** Select a file, then adjust the block size and playback speed if needed. When exporting a GIF, choose an exact frame count or a multiple of the source block count. You can also set the frame rate and resolution.
- **Receive.** The camera reads the QR frames. The app filters duplicates, and a Web Worker uses Luby Transform decoding to recover the file and its original filename once enough blocks arrive.
- **Verify.** Before offering the GIF for download, the sender uses the decoder to confirm that the exported sequence can reconstruct the original bytes. Real-world scan performance depends on QR density, display brightness, camera focus, and playback speed.

## Run locally

Use Node.js 22 or 24 and the pinned pnpm version, 10.7.1. Run the following commands from the repository root. [Nuxt setup documentation](https://nuxt.com/docs/3.x/getting-started/installation)

```sh
npm install -g pnpm@10.7.1
pnpm install --frozen-lockfile
pnpm run dev
```

Open the local app and select **Send** to play the QR sequence. On the device with a camera, open **Receive**, grant camera access, and point it at the screen. Use an HTTPS URL that the receiving device can access when opening the app across devices. [Local app](http://localhost:3000/) · [Browser camera permissions](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia#privacy_and_security)

### Try the GIF demo

1. Select a small file in **Send**, expand **Save QR sequence as GIF**, and choose **Export GIF**.
2. Play the GIF on a separate screen. You can also play the demo GIF included in this repository. Keep the image at its original aspect ratio.
3. Open **Receive** and point the camera at the animation. Select **Download as file** when it appears. The bundled example restores `glyphrelay-demo.txt`. Compare it with the sample text linked above.

## Build and test

```sh
pnpm run build
pnpm run start
```

```sh
pnpm run stub
pnpm run test --run
pnpm run typecheck
```

`app/` contains the sender, receiver, and decoder worker. `utils/` handles GIF export and data processing. `packages/` contains the upstream fountain-code library, QR renderer, and terminal CLI. Each package has its own documentation.

## Credits and license

GlyphRelay QR is based on the Qrs project. This edition updates the branding and demo, preserves Unicode filenames during transfer, and lets the receiver decide when to open a received web link. The original credits and MIT license are included. [Upstream Qrs repository](https://github.com/qifi-dev/qrs) · [MIT license](LICENSE)
