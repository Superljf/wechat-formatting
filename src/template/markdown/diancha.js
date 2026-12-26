export default `/* 点茶：建盏乌褐与茶汤琥珀金，深浅明暗对比 */
#nice {
  counter-reset: dianchah2;
  padding: 14px 12px;
  background: #ffffff;
  color: #3a2e23;
  font-size: 15px;
  line-height: 1.9;
  letter-spacing: 0.03em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #3a2e23;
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
  color: #2f231a;
}

#nice h1 {
  margin: 0.4em 0 1.25em;
  padding: 15px 16px;
  text-align: left;
  font-size: 16px;
  line-height: 1.8;
  letter-spacing: 0.06em;
  background: #2f231a;
  border-bottom: 4px solid #c2934b;
  border-radius: 6px;
  box-shadow: 0 6px 18px rgba(47, 35, 26, 0.18);
}

#nice h1 .prefix,
#nice h1 .suffix {
  display: none;
}

#nice h1 .content {
  display: inline;
  color: #f8f1e4;
}

#nice h2 {
  margin: 1.85em 0 0.85em;
  font-size: 16px;
  line-height: 1.65;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 8px;
  color: #b88437;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

#nice h2 .prefix:before {
  counter-increment: dianchah2;
  content: counter(dianchah2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  padding: 1px 6px;
  color: #2f231a;
  background: linear-gradient(transparent 58%, #ead9ba 58%);
}

#nice h3 {
  margin: 1.35em 0 0.55em;
  font-size: 16px;
}

#nice h3 .content {
  display: inline-block;
  padding-bottom: 2px;
  color: #8c5f24;
  border-bottom: 2px solid #c2934b;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.45em;
  font-size: 16px;
  color: #705232;
}

#nice ul,
#nice ol {
  margin: 0.85em 0;
  padding-left: 1.4em;
  color: #3a2e23;
}

#nice li section {
  color: #3a2e23;
  font-weight: 400;
  line-height: 1.9;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border-left: 4px solid #2f231a;
  border-radius: 0 6px 6px 0;
  background: #f7f1e5;
  color: #5e4c3b;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #5e4c3b;
}

#nice a {
  color: #9e6c24;
  font-weight: 600;
  border-bottom: 1px solid #d4b483;
}

#nice strong {
  color: #8c5a1e;
  font-weight: 700;
}

#nice em {
  color: #7a6550;
}

#nice hr {
  margin: 1.8em auto;
  width: 65%;
  border: none;
  height: 2px;
  background: #dcc7a3;
}

#nice p code,
#nice li code {
  color: #7a4e18;
  background: #f5ecdc;
  border-radius: 4px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border-radius: 6px;
}

#nice figcaption {
  color: #8a7763;
  font-size: 13px;
}

#nice table tr th {
  background: #2f231a;
  color: #f8f1e4;
  border-color: #2f231a;
}

#nice table tr td {
  color: #3a2e23;
  border-color: #e4d6be;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #9e6c24;
}
`;
