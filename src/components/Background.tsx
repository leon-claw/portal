/**
 * 全局背景：极光渐变 + 网格 + 噪点，纯展示组件。
 * 颜色跟随主题变量，深浅色下都保持通透。
 */
export default function Background() {
  return (
    <div aria-hidden className="background-layer">
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="blob blob-c" />
      <div className="grid-lines" />
      <div className="noise" />
      <div className="vignette" />
    </div>
  );
}
