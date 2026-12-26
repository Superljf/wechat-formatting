export default `/* 暖砂：沙丘、砂粒与暖米色 */
#nice {
  counter-reset: clayh2;
  color: #5a4636;
  font-size: 15px;
  line-height: 1.85;
  letter-spacing: 0.03em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #5a4636;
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
  color: #8a6238;
}

#nice h1 {
  margin: 1.7em 0 1em;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.08em;
}

/* 一级标题上方：沙丘 */
#nice h1:before {
  content: "";
  display: block;
  width: 72px;
  height: 18px;
  margin: 0 auto 10px;
  border-radius: 50% 50% 0 0;
  background:
    radial-gradient(circle at 18% 70%, #d8b48a 0 1.5px, transparent 2px),
    radial-gradient(circle at 42% 55%, #c49a6c 0 1.5px, transparent 2px),
    radial-gradient(circle at 68% 72%, #d8b48a 0 1.5px, transparent 2px),
    linear-gradient(#f0dcc0, #c9a06e);
}

#nice h1 .content {
  display: inline;
  color: #8a6238;
}

#nice h1:after {
  content: "";
  display: block;
  width: 88px;
  height: 6px;
  margin: 10px auto 0;
  background:
    radial-gradient(ellipse 10px 4px at 10px 3px, #c9a06e 60%, transparent 62%) 0 0 / 20px 6px,
    radial-gradient(ellipse 10px 4px at 10px 3px, #e4c9a4 60%, transparent 62%) 10px 0 / 20px 6px;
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
  color: #8a6238;
  background:
    radial-gradient(circle at 30% 35%, #f6ead8 0 2px, transparent 2.4px),
    radial-gradient(circle at 70% 62%, #e8d0b0 0 1.6px, transparent 2px),
    #f3e2cc;
  border-radius: 50%;
  font-size: 12px;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: clayh2;
  content: counter(clayh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  color: #8a6238;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 8px;
  vertical-align: middle;
  border-radius: 50%;
  background: #c9a06e;
}

#nice h3 .content {
  display: inline-block;
  color: #8a6238;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #9a7350;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #5a4636;
}

#nice li section {
  color: #5a4636;
  font-weight: 400;
  line-height: 1.85;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border: none;
  background:
    radial-gradient(circle at 12px 12px, rgba(201, 160, 110, 0.28) 0 1.4px, transparent 1.8px) 0 0 / 14px 14px,
    #f7efe4;
  color: #8a735c;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #8a735c;
}

#nice a {
  color: #8a6238;
  font-weight: 500;
  border-bottom: 1px solid #d8b48a;
}

#nice strong {
  color: #8a6238;
  font-weight: 700;
}

#nice em {
  color: #9a7350;
}

#nice hr {
  margin: 1.8em auto;
  width: 70%;
  height: 8px;
  border: none;
  background:
    radial-gradient(ellipse 10px 4px at 10px 4px, #c9a06e 60%, transparent 62%) 0 0 / 20px 8px;
}

#nice p code,
#nice li code {
  color: #8a6238;
  background: #f3e6d4;
  border-radius: 3px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border-radius: 2px;
  border: 6px solid #f3e6d4;
}

#nice figcaption {
  color: #9a8470;
  font-size: 13px;
}

#nice table tr th {
  background: #f3e2cc;
  color: #8a6238;
  border-color: #e0c8a8;
}

#nice table tr td {
  color: #5a4636;
  border-color: #e0c8a8;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #8a6238;
}
`;
