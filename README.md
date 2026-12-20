# Version Converter

A browser-based tool that converts Minecraft modpacks (`.mrpack` and `.zip`) to a different Minecraft version and mod loader. It runs entirely client-side—no server uploads or installations required.

## What It Does
- **Identifies Mods Automatically:** Reads your uploaded `.mrpack` manifest or calculates **SHA-1 hashes** for `.jar` files inside a `.zip` archive to identify each mod via the Modrinth API v2.
- **Version Verification:** Checks the modpack's current Minecraft version and loader against what you enter before starting the conversion.
- **Finds Matching Updates:** Looks up the latest compatible file for every identified mod on Modrinth matching your target Minecraft version and loader (Fabric, Forge, NeoForge, or Quilt).
- **Packages Everything Back:** Downloads the updated `.jar` files directly in your browser and bundles them—along with a detailed conversion report (`donusturme-raporu.txt`) listing succeeded and missing mods—into a single downloadable `.zip` file.

## How to Use
1. **Open the App:** Download `index.html` and open it in any modern web browser (or host it directly with GitHub Pages).
2. **Upload Your Modpack:** Drag and drop a `.mrpack` or `.zip` file onto the upload area (or click to browse).
3. **Verify Current Details:** Confirm the detected current Minecraft version and loader.
4. **Select Target Version:** Enter or pick the target Minecraft version you want to convert to, and choose the desired mod loader.
5. **Convert & Download:** Click the convert button. Monitor the progress and filterable mod status table (All / Converted / Missing). Once complete, download the generated `.zip` package.

## Built With
- HTML5 / CSS3 / Vanilla JavaScript
- Web Crypto API (SHA-1 hashing)
- [JSZip](https://stuk.github.io/jszip/)
- [Modrinth API v2](https://docs.modrinth.com/)

## Limitations
- Only mods hosted on **Modrinth** can be automatically resolved and updated.
- Mods without a release for your target Minecraft version or loader will be listed as missing in the final report.
- `.rar` archives cannot be extracted directly in the browser; convert them to `.zip` first if needed.

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
