/* Site navigation — 12-page edition. */
window.SITE_NAV = {
  pages: {
    1:  { file: "pages/01-index.html",               title: "首页" },
    2:  { file: "pages/02-history.html",             title: "历史沿革" },
    3:  { file: "pages/03-region-culture.html",      title: "地域文化" },
    4:  { file: "pages/04-art-status-heritage.html", title: "艺术地位与非遗" },
    5:  { file: "pages/05-materials-tools.html",     title: "材料与工具" },
    6:  { file: "pages/06-process.html",             title: "工序流程" },
    7:  { file: "pages/07-carving-techniques.html",  title: "雕刻技法" },
    8:  { file: "pages/08-motifs.html",              title: "题材纹样" },
    9:  { file: "pages/09-preservation.html",        title: "保护与传承" },
    10: { file: "pages/10-contemporary.html",        title: "当代创新" },
    11: { file: "pages/11-gallery.html",             title: "精品鉴赏库" },
    12: { file: "pages/12-interactive.html",         title: "交互体验" }
  },
  groups: [
    { label: "首页",     x: 520,  pages: [1] },
    { label: "历史文化", x: 650,  pages: [2, 3, 4] },
    { label: "工艺技法", x: 780,  pages: [5, 6, 7] },
    { label: "图案纹样", x: 910, pages: [8] },
    { label: "传承创新", x: 1040, pages: [9, 10] },
    { label: "鉴赏互动", x: 1170, pages: [11, 12] }
  ],
  brand: { zh: "徽州木雕", en: "HUIZHOU WOODCARVING", logo: "assets/images/logo.jpg" }
};
