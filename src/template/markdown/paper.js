export default `/* 素笺：信笺纸、朱丝栏与页码 */
#nice {
  counter-reset: paperh2;
  color: #3d3832;
  font-size: 15px;
  line-height: 1.9;
  letter-spacing: 0.04em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #3d3832;
  font-size: 15px;
  line-height: 1.9;
}

#nice h1,
#nice h2,
#nice h3,
#nice h4,
#nice h5,
#nice h6 {
  font-weight: 700;
  line-height: 1.45;
  color: #3d3832;
}

#nice h1 {
  margin: 1.7em 0 1em;
  padding: 14px 16px 14px 20px;
  text-align: left;
  font-size: 16px;
  line-height: 1.8;
  letter-spacing: 0.08em;
  background: #fbf6ea;
  border: 1px solid #e6d8c0;
  border-left: 3px solid #b5523f;
}

#nice h1 .content {
  display: inline;
  color: #3d3832;
}

#nice h1 .suffix {
  display: inline-block;
  margin-left: 8px;
  padding: 0 5px;
  color: #fff8f3;
  background: #b5523f;
  font-size: 12px;
  line-height: 18px;
  letter-spacing: 0;
  vertical-align: middle;
}

#nice h1 .suffix:before {
  content: "笺";
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  min-width: 24px;
  height: 24px;
  margin-right: 8px;
  line-height: 22px;
  text-align: center;
  vertical-align: middle;
  color: #b5523f;
  border: 1px solid #b5523f;
  background: #fbf6ea;
  font-size: 12px;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: paperh2;
  content: counter(paperh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  padding-bottom: 2px;
  color: #3d3832;
  border-bottom: 1px solid #d8c7a8;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: none;
}

#nice h3 .content {
  display: inline-block;
  color: #3d3832;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #6a5f54;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #3d3832;
}

#nice li section {
  color: #3d3832;
  font-weight: 400;
  line-height: 1.9;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border-left: 3px solid #b5523f;
  background: #fbf6ea;
  color: #7a6e62;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #7a6e62;
}

#nice a {
  color: #b5523f;
  font-weight: 500;
  border-bottom: 1px solid #e0c8b8;
}

#nice strong {
  color: #3d3832;
  font-weight: 700;
}

#nice em {
  color: #6a5f54;
}

#nice hr {
  margin: 1.8em 0;
  border: none;
  border-top: 1px solid #d8c7a8;
  box-shadow: 0 6px 0 -5px #eadfcb;
}

#nice p code,
#nice li code {
  color: #b5523f;
  background: #fbf6ea;
  border-radius: 0;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: 1px solid #e6d8c0;
  padding: 6px;
  background: #fbf6ea;
}

#nice figcaption {
  color: #8a7c6e;
  font-size: 13px;
}

#nice table tr th {
  background: #fbf6ea;
  color: #3d3832;
  border-color: #d8c7a8;
}

#nice table tr td {
  color: #3d3832;
  border-color: #d8c7a8;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #b5523f;
}
`;
