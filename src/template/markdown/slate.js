export default `/* 墨灰：墨晕、飞白与宣纸灰 */
#nice {
  counter-reset: slateh2;
  color: #333333;
  font-size: 15px;
  line-height: 1.9;
  letter-spacing: 0.04em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #333333;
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
  color: #1f1f1f;
}

#nice h1 {
  margin: 1.7em 0 1em;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.12em;
}

/* 一级标题上方：墨晕 */
#nice h1:before {
  content: "";
  display: block;
  width: 28px;
  height: 22px;
  margin: 0 auto 10px;
  border-radius: 60% 40% 55% 45%;
  background:
    radial-gradient(circle at 40% 40%, #1f1f1f 0 8px, #5a5a5a 12px, transparent 16px);
}

#nice h1 .content {
  display: inline;
  color: #1f1f1f;
}

#nice h1:after {
  content: "";
  display: block;
  width: 92px;
  height: 6px;
  margin: 10px auto 0;
  background: linear-gradient(90deg, transparent, #1f1f1f 18%, #6a6a6a 52%, #1f1f1f 78%, transparent);
  opacity: 0.85;
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  min-width: 26px;
  height: 26px;
  margin-right: 8px;
  line-height: 26px;
  text-align: center;
  vertical-align: middle;
  color: #f6f4f0;
  background:
    radial-gradient(circle at 35% 35%, #3a3a3a 0 10px, #1f1f1f 16px);
  border-radius: 58% 42% 50% 50%;
  font-size: 12px;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: slateh2;
  content: counter(slateh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  color: #1f1f1f;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 9px;
  height: 9px;
  margin-right: 8px;
  vertical-align: middle;
  border-radius: 60% 40% 55% 45%;
  background: #1f1f1f;
}

#nice h3 .content {
  display: inline-block;
  color: #1f1f1f;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #555555;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #333333;
}

#nice li section {
  color: #333333;
  font-weight: 400;
  line-height: 1.9;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border: none;
  background:
    radial-gradient(circle at 0 50%, rgba(31, 31, 31, 0.12), transparent 42%),
    #f4f2ee;
  color: #666666;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #666666;
}

#nice a {
  color: #1f1f1f;
  font-weight: 500;
  border-bottom: 1px solid #8a8a8a;
}

#nice strong {
  color: #1f1f1f;
  font-weight: 700;
}

#nice em {
  color: #555555;
}

#nice hr {
  margin: 1.8em auto;
  width: 70%;
  height: 8px;
  border: none;
  background: radial-gradient(ellipse at center, #1f1f1f 0 18%, #6a6a6a 42%, transparent 72%);
}

#nice p code,
#nice li code {
  color: #1f1f1f;
  background: #eceae6;
  border-radius: 0;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: none;
  box-shadow: 0 0 0 1px #d8d4ce;
}

#nice figcaption {
  color: #777777;
  font-size: 13px;
}

#nice table tr th {
  background: #1f1f1f;
  color: #f6f4f0;
  border-color: #8a8a8a;
}

#nice table tr td {
  color: #333333;
  border-color: #d0ccc6;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #1f1f1f;
}
`;
