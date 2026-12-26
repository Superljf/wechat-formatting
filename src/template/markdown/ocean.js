export default `/* 海蓝：潮线、浪花与深海青蓝 */
#nice {
  counter-reset: oceanh2;
  color: #243844;
  font-size: 15px;
  line-height: 1.85;
  letter-spacing: 0.03em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #243844;
  font-size: 15px;
  line-height: 1.85;
}

#nice h1,
#nice h2,
#nice h3,
#nice h4,
#nice h5,
#nice h6 {
  font-weight: 700;
  line-height: 1.45;
  color: #0d5c73;
}

#nice h1 {
  margin: 1.7em 0 1em;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.08em;
}

/* 一级标题上方：浪 */
#nice h1:before {
  content: "";
  display: block;
  width: 78px;
  height: 14px;
  margin: 0 auto 10px;
  background:
    radial-gradient(ellipse 12px 8px at 12px 12px, transparent 7px, #1a7f96 7.5px 9.5px, transparent 10px) 0 0 / 24px 14px,
    radial-gradient(ellipse 12px 8px at 12px 12px, transparent 7px, #7eb8c6 7.5px 9px, transparent 9.5px) 12px 2px / 24px 14px;
}

#nice h1 .content {
  display: inline;
  color: #0d5c73;
}

#nice h1:after {
  content: "";
  display: block;
  width: 96px;
  height: 8px;
  margin: 10px auto 0;
  background:
    radial-gradient(ellipse 10px 5px at 10px 6px, #0d5c73 55%, transparent 57%) 0 0 / 20px 8px,
    radial-gradient(ellipse 10px 5px at 10px 6px, #7eb8c6 55%, transparent 57%) 10px 1px / 20px 8px;
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 8px;
  color: #1a7f96;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: oceanh2;
  content: counter(oceanh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  padding-bottom: 3px;
  color: #0d5c73;
  background:
    radial-gradient(ellipse 8px 4px at 8px 100%, #7eb8c6 55%, transparent 57%) 0 100% / 16px 6px repeat-x;
}

#nice h2 .suffix {
  display: inline-block;
  width: 16px;
  height: 10px;
  margin-left: 8px;
  vertical-align: middle;
  border-radius: 50% 50% 40% 40%;
  background: #d7eef2;
  box-shadow: inset 0 -3px 0 #1a7f96;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 14px;
  height: 8px;
  margin-right: 8px;
  vertical-align: middle;
  border-radius: 50% 50% 40% 40%;
  background: #1a7f96;
}

#nice h3 .content {
  display: inline-block;
  color: #0d5c73;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #3d7384;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #243844;
}

#nice li section {
  color: #243844;
  font-weight: 400;
  line-height: 1.85;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border: none;
  border-top: 3px solid #1a7f96;
  background: #eef7f8;
  color: #5b7380;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #5b7380;
}

#nice a {
  color: #0d5c73;
  font-weight: 500;
  border-bottom: 1px solid #7eb8c6;
}

#nice strong {
  color: #0d5c73;
  font-weight: 700;
}

#nice em {
  color: #3d7384;
}

#nice hr {
  margin: 1.8em auto;
  width: 72%;
  height: 10px;
  border: none;
  background:
    radial-gradient(ellipse 10px 6px at 10px 8px, transparent 5px, #1a7f96 5.5px 7px, transparent 7.5px) 0 0 / 20px 10px;
}

#nice p code,
#nice li code {
  color: #0d5c73;
  background: #e7f3f6;
  border-radius: 3px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border-radius: 0;
  border-bottom: 4px solid #1a7f96;
}

#nice figcaption {
  color: #6d8792;
  font-size: 13px;
}

#nice table tr th {
  background: #0d5c73;
  color: #ffffff;
  border-color: #7eb8c6;
}

#nice table tr td {
  color: #243844;
  border-color: #c5dde3;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #0d5c73;
}
`;
