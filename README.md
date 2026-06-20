# Bilibili 3x Shortcut

在 B 站网页版视频页面按 `Alt + 3`，把当前视频切换到 3 倍速；再按一次，恢复到切换前的原始倍速。

## 安装方式

1. 打开 Chrome 或 Edge 的扩展管理页：
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
2. 打开“开发者模式”。
3. 点击“加载已解压的扩展”。
4. 选择这个文件夹：`bilibili-3x-shortcut`
5. 打开或刷新 bilibili 视频页面，按 `Alt + 3` 切到 3 倍速，再按一次恢复原速。

## 修改快捷键

默认快捷键在 `content.js` 里：

```js
const HOTKEY_CODE = "Digit3";
```

现在的判断条件是 `Alt + 3`。如果想改成别的组合键，可以调整文件末尾的 `keydown` 判断。
