export default `/* 剪纸：正红与米白，取窗花、方胜与对称镂空 */
#nice {
  counter-reset: jianzhih2;
  color: #3b2a2a;
  font-size: 15px;
  line-height: 1.85;
  letter-spacing: 0.03em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #3b2a2a;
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
  color: #c41e3a;
}

#nice h1 {
  margin: 1.7em 0 1em;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.1em;
}

#nice h1:before,
#nice h1:after {
  content: "";
  display: block;
  width: 18px;
  height: 18px;
  margin: 0 auto;
  border: 2px solid #c41e3a;
  background:
    linear-gradient(#c41e3a, #c41e3a) center/8px 2px no-repeat,
    linear-gradient(#c41e3a, #c41e3a) center/2px 8px no-repeat,
    #fff7f4;
}

#nice h1:before {
  margin-bottom: 10px;
}

#nice h1:after {
  margin-top: 10px;
}

#nice h1 .content {
  display: inline;
  color: #c41e3a;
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
  line-height: 22px;
  text-align: center;
  vertical-align: middle;
  color: #c41e3a;
  background: #fff7f4;
  border: 2px solid #c41e3a;
  font-size: 12px;
  letter-spacing: 0;
}

#nice h2 .prefix:before {
  counter-increment: jianzhih2;
  content: counter(jianzhih2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  color: #c41e3a;
}

#nice h2 .suffix {
  display: inline-block;
  width: 14px;
  height: 14px;
  margin-left: 8px;
  vertical-align: middle;
  border: 2px solid #c41e3a;
  background:
    linear-gradient(#c41e3a, #c41e3a) center/6px 2px no-repeat,
    linear-gradient(#c41e3a, #c41e3a) center/2px 6px no-repeat;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 8px;
  vertical-align: middle;
  border: 2px solid #c41e3a;
  background: #fff7f4;
}

#nice h3 .content {
  display: inline-block;
  color: #c41e3a;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #8f3040;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #3b2a2a;
}

#nice li section {
  color: #3b2a2a;
  font-weight: 400;
  line-height: 1.85;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border: 2px solid #c41e3a;
  background: #fff7f4;
  color: #6d4a4a;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #6d4a4a;
}

#nice a {
  color: #c41e3a;
  font-weight: 500;
  border-bottom: 1px solid #c41e3a;
}

#nice strong {
  color: #c41e3a;
  font-weight: 700;
}

#nice em {
  color: #8f3040;
}

#nice hr {
  margin: 1.8em auto;
  width: 64%;
  height: 10px;
  border: none;
  background:
    linear-gradient(#c41e3a, #c41e3a) center/100% 2px no-repeat,
    linear-gradient(#c41e3a, #c41e3a) center/2px 10px no-repeat;
}

#nice p code,
#nice li code {
  color: #c41e3a;
  background: #fff1ee;
  border-radius: 2px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: 2px solid #c41e3a;
  padding: 3px;
  background: #fff7f4;
}

#nice figcaption {
  color: #8f6a6a;
  font-size: 13px;
}

#nice table tr th {
  background: #c41e3a;
  color: #ffffff;
  border-color: #c41e3a;
}

#nice table tr td {
  color: #3b2a2a;
  border-color: #e7c4c4;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #c41e3a;
}
`;
