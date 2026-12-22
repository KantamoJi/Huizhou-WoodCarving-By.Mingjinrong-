/* Site navigation — edit here to rename pages, regroup them or add new ones.
   `file` is relative to the site root. */
window.SITE_NAV = {
  pages: {
    1:  { file: "pages/01-index.html",               title: "首页总览与导览" },
    2:  { file: "pages/02-history.html",             title: "历史沿革" },
    3:  { file: "pages/03-region-culture.html",      title: "地域文化" },
    4:  { file: "pages/04-art-status-heritage.html", title: "艺术地位与非遗" },
    5:  { file: "pages/05-materials-tools.html",     title: "材料与工具" },
    6:  { file: "pages/06-process.html",             title: "工序流程" },
    7:  { file: "pages/07-carving-techniques.html",  title: "雕刻技法" },
    8:  { file: "pages/08-motifs.html",              title: "题材纹样" },
    9:  { file: "pages/09-auspicious-meaning.html",  title: "吉祥寓意" },
    10: { file: "pages/10-allusions.html",           title: "典故出处" },
    11: { file: "pages/11-architectural-parts.html", title: "建筑构件实例" },
    12: { file: "pages/12-preservation.html",        title: "保护与传承" },
    13: { file: "pages/13-contemporary.html",        title: "当代创新" },
    14: { file: "pages/14-gallery.html",             title: "精品鉴赏库" },
    15: { file: "pages/15-interactive.html",         title: "交互体验" }
  },
  /* UNVERIFIED: the design only shows these six top-level labels (x = 620 + 130·n).
     Which pages sit under each label is an assumption. */
  groups: [
    { label: "首页",     x: 520,  pages: [1] },
    { label: "历史文化", x: 650,  pages: [2, 3, 4] },
    { label: "工艺技法", x: 780,  pages: [5, 6, 7] },
    { label: "图案寓意", x: 910, pages: [8, 9, 10] },
    { label: "传承应用", x: 1040, pages: [11, 12, 13] },
    { label: "鉴赏互动", x: 1170, pages: [14, 15] }
  ],
  brand: { zh: "徽州木雕", en: "HUIZHOU WOODCARVING", logo: "assets/images/logo.jpg" }
};
