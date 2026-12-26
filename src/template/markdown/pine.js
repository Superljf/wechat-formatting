export default `/* 松绿：松针、松果与林间深绿 */
#nice {
  counter-reset: pineh2;
  color: #2c3a30;
  font-size: 15px;
  line-height: 1.85;
  letter-spacing: 0.03em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #2c3a30;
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
  color: #1f4d32;
}

#nice h1 {
  margin: 1.7em 0 1em;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.08em;
}

/* 一级标题上方：松树 */
#nice h1:before {
  content: "";
  display: block;
  width: 28px;
  height: 32px;
  margin: 0 auto 8px;
  background: #1f4d32;
  clip-path: polygon(50% 0, 86% 34%, 68% 34%, 96% 64%, 70% 64%, 100% 100%, 0 100%, 30% 64%, 4% 64%, 32% 34%, 14% 34%);
}

#nice h1 .content {
  display: inline;
  color: #1f4d32;
}

#nice h1:after {
  content: "";
  display: block;
  width: 10px;
  height: 10px;
  margin: 10px auto 0;
  border-radius: 50% 50% 45% 45%;
  background:
    radial-gradient(circle at 50% 40%, #c4a06a 0 2px, transparent 2.4px),
    #8a6238;
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 8px;
  color: #2f6b45;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: pineh2;
  content: counter(pineh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  color: #1f4d32;
}

/* 二级标题后缀：松针 */
#nice h2 .suffix {
  display: inline-block;
  width: 18px;
  height: 12px;
  margin-left: 8px;
  vertical-align: middle;
  background:
    linear-gradient(70deg, transparent 46%, #2f6b45 46% 54%, transparent 54%),
    linear-gradient(90deg, transparent 46%, #1f4d32 46% 54%, transparent 54%),
    linear-gradient(110deg, transparent 46%, #2f6b45 46% 54%, transparent 54%);
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 12px;
  height: 10px;
  margin-right: 8px;
  vertical-align: middle;
  background:
    linear-gradient(70deg, transparent 46%, #2f6b45 46% 54%, transparent 54%),
    linear-gradient(110deg, transparent 46%, #2f6b45 46% 54%, transparent 54%);
}

#nice h3 .content {
  display: inline-block;
  color: #1f4d32;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #3f6a4c;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #2c3a30;
}

#nice li section {
  color: #2c3a30;
  font-weight: 400;
  line-height: 1.85;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border-left: 4px solid #1f4d32;
  background: #eef4ee;
  color: #5d6d62;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #5d6d62;
}

#nice a {
  color: #1f4d32;
  font-weight: 500;
  border-bottom: 1px solid #8fb39a;
}

#nice strong {
  color: #1f4d32;
  font-weight: 700;
}

#nice em {
  color: #3f6a4c;
}

#nice hr {
  margin: 1.8em auto;
  width: 64%;
  height: 12px;
  border: none;
  background:
    linear-gradient(70deg, transparent 46%, #2f6b45 46% 54%, transparent 54%) 0 0 / 18px 12px,
    linear-gradient(110deg, transparent 46%, #1f4d32 46% 54%, transparent 54%) 9px 0 / 18px 12px;
}

#nice p code,
#nice li code {
  color: #1f4d32;
  background: #e7f0e8;
  border-radius: 3px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border-radius: 2px;
  border: 1px solid #c5d7c8;
}

#nice figcaption {
  color: #6d7f72;
  font-size: 13px;
}

#nice table tr th {
  background: #1f4d32;
  color: #ffffff;
  border-color: #8fb39a;
}

#nice table tr td {
  color: #2c3a30;
  border-color: #c5d7c8;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #1f4d32;
}
`;
