import juice from "juice";
import {message} from "antd";
import {
  BASIC_THEME_ID,
  CODE_THEME_ID,
  MARKDOWN_THEME_ID,
  LAYOUT_ID,
  BOX_ID,
  FONT_THEME_ID,
  MJX_DATA_FORMULA,
} from "./constant";

export const solveWeChatMath = () => {
  const layout = document.getElementById(LAYOUT_ID);
  const mjxs = layout.getElementsByTagName("mjx-container");
  for (let i = 0; i < mjxs.length; i++) {
    const mjx = mjxs[i];
    if (!mjx.hasAttribute("jax")) {
      break;
    }

    // mjx.removeAttribute("data");
    mjx.removeAttribute("jax");
    mjx.removeAttribute("display");
    mjx.removeAttribute("tabindex");
    mjx.removeAttribute("ctxtmenu_counter");
    const svg = mjx.firstChild;
    const width = svg.getAttribute("width");
    const height = svg.getAttribute("height");
    svg.removeAttribute("width");
    svg.removeAttribute("height");
    svg.style.width = width;
    svg.style.height = height;
  }
};

export const solveZhihuMath = () => {
  const layout = document.getElementById(LAYOUT_ID);
  const mjxs = layout.getElementsByTagName("mjx-container");
  while (mjxs.length > 0) {
    const mjx = mjxs[0];
    let data = mjx.getAttribute(MJX_DATA_FORMULA);
    if (!data) {
      continue;
    }

    if (mjx.hasAttribute("display") && data.indexOf("\\tag") === -1) {
      data += "\\\\";
    }

    mjx.outerHTML = '<img class="Formula-image" data-eeimg="true" src="" alt="' + data + '">';
  }
};

export const solveJuejinMath = () => {
  const layout = document.getElementById(LAYOUT_ID);
  const mjxs = layout.getElementsByTagName("mjx-container");
  while (mjxs.length > 0) {
    const mjx = mjxs[0];
    const data = mjx.getAttribute(MJX_DATA_FORMULA);
    if (!data) {
      continue;
    }

    // 行间公式
    if (mjx.hasAttribute("display")) {
      mjx.outerHTML = `<figure><img class="equation" src="https://juejin.im/equation?tex=${data}" alt=""/></figure>`;
    }
    // 行内公式
    else {
      mjx.outerHTML = `<span><img style="display:inline;" class="equation" src="https://juejin.im/equation?tex=${data}" alt=""/></span>`;
    }
  }
};

// 掘金单独处理代码块
export const solveJuejinCode = (html) => {
  // 掘金代码不换行问题
  const brReg = /<pre([^>])*class="custom"([^>])*>(.*?)<\/pre>/g;
  const brMatchList = html.match(brReg);
  if (brMatchList) {
    for (const item of brMatchList) {
      const content = item
        .replace(/display: -webkit-box;/g, "display: block;") // -webkit-box替换为block
        .replace(/<br>/g, "\n<span/>") // <br>替换为\n<span/>
        .replace(/&nbsp;/g, " "); // 空格转回，不转回遇到 "$ " 情况会出现问题

      html = html.replace(item, content);
    }
  }
  return html;
};

export const addJuejinSuffix = () => {
  const suffix = document.createElement("p");
  suffix.id = "nice-suffix-juejin-container";
  suffix.className = "nice-suffix-juejin-container";
  suffix.innerHTML = `本文使用 <a href="https://superljf.github.io/wechat-formatting/">「公众号 Markdown 排版」</a> 排版`;

  const element = document.getElementById(LAYOUT_ID);
  element.appendChild(suffix);
};

// 解析标题序号写法：01、1、简1、第1章
const parseCounterContent = (raw) => {
  const value = raw.trim().replace(/\s+/g, " ");
  const withText = value.match(/^(?:"([^"]*)"|'([^']*)')\s+counter\([^)]+\)(?:\s+(?:"([^"]*)"|'([^']*)'))?$/);
  if (withText) {
    return {
      prefix: withText[1] != null ? withText[1] : withText[2] || "",
      suffix: withText[3] != null ? withText[3] : withText[4] || "",
      pad: false,
    };
  }
  if (/^counter\([^,)]+,\s*decimal-leading-zero\)$/.test(value)) {
    return {prefix: "", suffix: "", pad: true};
  }
  if (/^counter\([^)]+\)$/.test(value)) {
    return {prefix: "", suffix: "", pad: false};
  }
  return null;
};

// 公众号不认 CSS counter。juice 复制伪元素时会把 counter(...) 原样写进正文
const materializeHeadingCounters = (html, css) => {
  const formats = new Map();
  const rulePattern = /([^{}]+)\{([^{}]*)\}/g;
  let match = rulePattern.exec(css);
  while (match) {
    const selector = match[1];
    const body = match[2];
    if (/\.prefix\s*::?before/i.test(selector) && /counter\s*\(/i.test(body)) {
      const levelMatch = selector.match(/\bh([1-6])\b/);
      const contentMatch = body.match(/content\s*:\s*([^;]+)/i);
      if (levelMatch && contentMatch) {
        const format = parseCounterContent(contentMatch[1]);
        if (format) {
          formats.set(levelMatch[1], format);
        }
      }
    }
    match = rulePattern.exec(css);
  }
  if (!formats.size) {
    return {html, css};
  }

  const strippedCss = css.replace(/[^{}]*\.prefix\s*::?before[^{]*\{[^{}]*counter\s*\([^{}]*\}/gi, "");
  const doc = new DOMParser().parseFromString(`<div id="nice-counter-root">${html}</div>`, "text/html");
  const root = doc.getElementById("nice-counter-root");
  formats.forEach((format, level) => {
    const prefixes = root.querySelectorAll(`h${level} .prefix`);
    prefixes.forEach((node, index) => {
      const number = format.pad ? String(index + 1).padStart(2, "0") : String(index + 1);
      node.textContent = `${format.prefix}${number}${format.suffix}`;
    });
  });
  return {html: root.innerHTML, css: strippedCss};
};

export const solveHtml = () => {
  const element = document.getElementById(BOX_ID);

  const inner = element.children[0].children;
  for (const item of inner) {
    item.setAttribute("data-tool", "公众号排版");
  }
  let html = element.innerHTML;
  html = html.replace(/<mjx-container (class="inline.+?)<\/mjx-container>/g, "<span $1</span>");
  html = html.replace(/\s<span class="inline/g, '&nbsp;<span class="inline');
  html = html.replace(/svg><\/span>\s/g, "svg></span>&nbsp;");
  html = html.replace(/mjx-container/g, "section");
  html = html.replace(/class="mjx-solid"/g, 'fill="none" stroke-width="70"');
  html = html.replace(/<mjx-assistive-mml.+?<\/mjx-assistive-mml>/g, "");
  const basicStyle = document.getElementById(BASIC_THEME_ID).innerText;
  const markdownStyle = document.getElementById(MARKDOWN_THEME_ID).innerText;
  const codeStyle = document.getElementById(CODE_THEME_ID).innerText;
  const fontStyle = document.getElementById(FONT_THEME_ID).innerText;
  const prepared = materializeHeadingCounters(html, basicStyle + markdownStyle + codeStyle + fontStyle);
  let res = "";
  try {
    res = juice.inlineContent(prepared.html, prepared.css, {
      inlinePseudoElements: true,
      preserveImportant: true,
    });
  } catch (e) {
    message.error("请检查 CSS 文件是否编写正确！");
  }

  return res;
};

export const copySafari = (text) => {
  // 获取 input
  let input = document.getElementById("copy-input");
  if (!input) {
    // input 不能用 CSS 隐藏，必须在页面内存在。
    input = document.createElement("input");
    input.id = "copy-input";
    input.style.position = "absolute";
    input.style.left = "-1000px";
    input.style.zIndex = "-1000";
    document.body.appendChild(input);
  }
  // 让 input 选中一个字符，无所谓那个字符
  input.value = "NOTHING";
  input.setSelectionRange(0, 1);
  input.focus();

  // 复制触发
  document.addEventListener("copy", function copyCall(e) {
    e.preventDefault();
    e.clipboardData.setData("text/html", text);
    e.clipboardData.setData("text/plain", text);
    document.removeEventListener("copy", copyCall);
  });
  document.execCommand("copy");
};

export const buildWeChatHtml = () => {
  const layout = document.getElementById(LAYOUT_ID);
  if (!layout) {
    return "";
  }
  const html = layout.innerHTML;
  solveWeChatMath();
  const res = solveHtml();
  layout.innerHTML = html;
  return res;
};

export const copyWechatHtml = () => {
  const res = buildWeChatHtml();
  if (!res) {
    message.error("复制失败，请稍后重试");
    return false;
  }
  copySafari(res);
  message.success("已复制，请到微信公众平台粘贴");
  return true;
};

export const copyZhihuHtml = () => {
  const layout = document.getElementById(LAYOUT_ID);
  if (!layout) {
    message.error("复制失败，请稍后重试");
    return false;
  }
  const html = layout.innerHTML;
  solveZhihuMath();
  const res = solveHtml();
  copySafari(res);
  message.success("已复制，请到知乎粘贴");
  layout.innerHTML = html;
  return true;
};

export const copyJuejinHtml = () => {
  const layout = document.getElementById(LAYOUT_ID);
  if (!layout) {
    message.error("复制失败，请稍后重试");
    return false;
  }
  const html = layout.innerHTML;
  solveJuejinMath();
  addJuejinSuffix();
  let res = solveHtml();
  res = solveJuejinCode(res);
  copySafari(res);
  if (res.length > 60000) {
    message.error("超过 60000 字符，无法上传稀土掘金");
  } else {
    message.success("已复制，请到稀土掘金粘贴");
  }
  layout.innerHTML = html;
  return true;
};
