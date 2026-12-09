# Changes from Raganork-MD

Sirimath-MD is a modified version of [Raganork-MD](https://github.com/souravkl11/raganork-md) by Sourav K (GPL-3.0, see LICENSE and NOTICE).

- Renamed to Sirimath-MD: package name, pm2 process, defaults (`BOT_NAME`, `BOT_INFO`, `STICKER_DATA`), start message, language files, linked-device name.
- New default bot image (`plugins/utils/images/default.png`, used locally; change it any time with `.setimage` while replying to a photo).
- New menu layout (English).
- Updater no longer pulls from the original repository. Set `UPDATE_REPO=owner/repo` to use your own. `AUTO_UPDATE` now defaults to false.
- Dockerfile builds from this folder instead of cloning the original repo; timezone Asia/Colombo.
- Removed the original author's group blocklist, support link and store links from defaults.
- Left unchanged on purpose: the `RGNK~` session format and raganork.site session flow, and `core/private.js` (obfuscated upstream code).
