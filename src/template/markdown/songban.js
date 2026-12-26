export default `/* 宋版：仿宋刻雕版书页，宣纸暖黄、整页四周双边版框与朱砂方印 */
#nice {
  counter-reset: songbanh2;
  padding: 20px 18px;
  background: #fbf6ea;
  border: 3px double #383229;
  color: #241f19;
  font-size: 15px;
  line-height: 2;
  letter-spacing: 0.05em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #241f19;
  font-size: 15px;
  line-height: 2;
}

#nice h1,
#nice h2,
#nice h3,
#nice h4,
#nice h5,
#nice h6 {
  font-weight: 700;
  line-height: 1.45;
  color: #1c1813;
}

#nice h1 {
  margin: 0.3em 0 1.25em;
  padding: 6px 4px 12px;
  text-align: center;
  font-size: 16px;
  line-height: 1.8;
  letter-spacing: 0.14em;
  background: transparent;
  border-bottom: 2px solid #b03a2e;
}

#nice h1 .prefix,
#nice h1 .suffix {
  display: none;
}

#nice h1 .content {
  display: inline;
  color: #1c1813;
}

#nice h2 {
  margin: 1.8em 0 0.85em;
  font-size: 16px;
  line-height: 1.6;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 9px;
  padding: 1px 6px;
  vertical-align: middle;
  color: #fbf6ea;
  background: #b03a2e;
  font-size: 12px;
  line-height: 1.5;
  letter-spacing: 0.04em;
}

#nice h2 .prefix:before {
  counter-increment: songbanh2;
  content: counter(songbanh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  color: #1c1813;
}

#nice h3 {
  margin: 1.35em 0 0.55em;
  font-size: 16px;
}

#nice h3 .content {
  display: inline-block;
  padding-left: 8px;
  color: #b03a2e;
  border-left: 3px solid #b03a2e;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.45em;
  font-size: 16px;
  color: #3d362d;
}

#nice ul,
#nice ol {
  margin: 0.85em 0;
  padding-left: 1.4em;
  color: #241f19;
}

#nice li section {
  color: #241f19;
  font-weight: 400;
  line-height: 1.95;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border-left: 3px double #383229;
  background: #f4ecd9;
  color: #574f44;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #574f44;
}

#nice a {
  color: #b03a2e;
  font-weight: 600;
  border-bottom: 1px solid #d49c94;
}

#nice strong {
  color: #b03a2e;
  font-weight: 700;
}

#nice em {
  color: #6b6154;
}

#nice hr {
  margin: 1.8em 0;
  border: none;
  border-top: 3px double #9e9382;
}

#nice p code,
#nice li code {
  color: #9e3126;
  background: #f1e7d2;
  border-radius: 2px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: 1px solid #c9bea8;
}

#nice figcaption {
  color: #7d7365;
  font-size: 13px;
}

#nice table tr th {
  background: #383229;
  color: #fbf6ea;
  border-color: #383229;
}

#nice table tr td {
  color: #241f19;
  background: #fdfaf2;
  border-color: #cfc4b0;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #b03a2e;
}
`;
