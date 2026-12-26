export default `/* 月份牌：海派复古，取花边、年月与旧广告色 */
#nice {
  counter-reset: yuefenpaih2;
  color: #3f342c;
  font-size: 15px;
  line-height: 1.85;
  letter-spacing: 0.03em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #3f342c;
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
  color: #9c3b4a;
}

#nice h1 {
  margin: 1.7em 0 1em;
  padding: 12px 10px;
  text-align: center;
  font-size: 16px;
  line-height: 1.8;
  letter-spacing: 0.08em;
  border: 2px solid #c9a36a;
  box-shadow: 0 0 0 3px #fff8ee, 0 0 0 4px #9c3b4a;
  background: #fff8ee;
}

#nice h1 .prefix,
#nice h1 .suffix {
  display: inline;
  color: #c9a36a;
  letter-spacing: 0;
}

#nice h1 .prefix:before {
  content: "★ ";
}

#nice h1 .suffix:before {
  content: " ★";
}

#nice h1 .content {
  display: inline;
  color: #9c3b4a;
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 8px;
  padding: 1px 6px;
  color: #9c3b4a;
  background: #fff8ee;
  border-top: 1px solid #c9a36a;
  border-bottom: 1px solid #c9a36a;
  font-size: 13px;
  letter-spacing: 0.06em;
}

#nice h2 .prefix:before {
  counter-increment: yuefenpaih2;
  content: "第" counter(yuefenpaih2) "章";
}

#nice h2 .content {
  display: inline;
  color: #9c3b4a;
}

#nice h2 .suffix {
  display: none;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .content {
  display: inline-block;
  padding: 0 2px 2px;
  color: #9c3b4a;
  border-bottom: 1px dashed #c9a36a;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #7a4a42;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #3f342c;
}

#nice li section {
  color: #3f342c;
  font-weight: 400;
  line-height: 1.85;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border: 1px solid #c9a36a;
  background: #fff8ee;
  color: #6d5a4c;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #6d5a4c;
}

#nice a {
  color: #2f6f78;
  font-weight: 500;
  border-bottom: 1px solid #c9a36a;
}

#nice strong {
  color: #9c3b4a;
  font-weight: 700;
}

#nice em {
  color: #7a4a42;
}

#nice hr {
  margin: 1.8em auto;
  width: 72%;
  height: 8px;
  border: none;
  border-top: 1px solid #c9a36a;
  border-bottom: 1px solid #9c3b4a;
}

#nice p code,
#nice li code {
  color: #9c3b4a;
  background: #fff1e4;
  border-radius: 2px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: 1px solid #c9a36a;
  padding: 4px;
  background: #fff8ee;
}

#nice figcaption {
  color: #8a7464;
  font-size: 13px;
}

#nice table tr th {
  background: #9c3b4a;
  color: #fff8ee;
  border-color: #c9a36a;
}

#nice table tr td {
  color: #3f342c;
  border-color: #e4d2b8;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #9c3b4a;
}
`;
