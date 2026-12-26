export default `/* 汝窑：雨过天青满釉感，淡青纸面、实底釉匾与圆润青瓷胶囊 */
#nice {
  counter-reset: ruyaoh2;
  padding: 18px 16px;
  background: #f3f9f9;
  border-radius: 12px;
  color: #263c3e;
  font-size: 15px;
  line-height: 1.95;
  letter-spacing: 0.04em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #263c3e;
  font-size: 15px;
  line-height: 1.95;
}

#nice h1,
#nice h2,
#nice h3,
#nice h4,
#nice h5,
#nice h6 {
  font-weight: 700;
  line-height: 1.45;
  color: #2f6164;
}

#nice h1 {
  margin: 0.4em 0 1.2em;
  padding: 14px 16px;
  text-align: center;
  font-size: 16px;
  line-height: 1.8;
  letter-spacing: 0.07em;
  background: #4e8083;
  border-radius: 14px;
  box-shadow: 0 6px 18px rgba(78, 128, 131, 0.22);
}

#nice h1 .prefix,
#nice h1 .suffix {
  display: none;
}

#nice h1 .content {
  display: inline;
  color: #f7fbfb;
}

#nice h2 {
  margin: 1.8em 0 0.9em;
  padding: 6px 16px;
  display: inline-block;
  font-size: 16px;
  line-height: 1.6;
  background: #dceeee;
  border-radius: 999px;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 7px;
  color: #9e8056;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

#nice h2 .prefix:before {
  counter-increment: ruyaoh2;
  content: counter(ruyaoh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  color: #275558;
}

#nice h3 {
  margin: 1.35em 0 0.55em;
  font-size: 16px;
}

#nice h3 .content {
  display: inline-block;
  padding: 2px 10px;
  color: #3a6b6e;
  background: #e5f2f2;
  border-radius: 6px;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.45em;
  font-size: 16px;
  color: #4e8083;
}

#nice ul,
#nice ol {
  margin: 0.85em 0;
  padding-left: 1.4em;
  color: #263c3e;
}

#nice li section {
  color: #263c3e;
  font-weight: 400;
  line-height: 1.9;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border: none;
  border-radius: 10px;
  background: #e5f1f1;
  color: #435c5e;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #435c5e;
}

#nice a {
  color: #396e71;
  font-weight: 600;
  border-bottom: 1px solid #b89e76;
}

#nice strong {
  color: #2c6266;
  font-weight: 700;
}

#nice em {
  color: #5b7476;
}

#nice hr {
  margin: 1.8em auto;
  width: 60%;
  border: none;
  height: 2px;
  border-radius: 2px;
  background: #cbe0e0;
}

#nice p code,
#nice li code {
  color: #2d6063;
  background: #e1efef;
  border-radius: 6px;
  padding: 2px 6px;
  font-size: 14px;
}

#nice img {
  border-radius: 10px;
}

#nice figcaption {
  color: #6b8587;
  font-size: 13px;
}

#nice table tr th {
  background: #4e8083;
  color: #f7fbfb;
  border-color: #4e8083;
}

#nice table tr td {
  color: #263c3e;
  background: #ffffff;
  border-color: #d2e4e4;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #396e71;
}
`;
