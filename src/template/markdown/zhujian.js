export default `/* 竹简：浅褐与竹青，取简牍编绳与竖简 */
#nice {
  counter-reset: zhujianh2;
  color: #4a3b2a;
  font-size: 15px;
  line-height: 1.95;
  letter-spacing: 0.04em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #4a3b2a;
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
  color: #5c4a32;
}

#nice h1 {
  margin: 1.7em 0 1em;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.14em;
}

#nice h1:before {
  content: "";
  display: block;
  width: 8px;
  height: 28px;
  margin: 0 auto 10px;
  background: repeating-linear-gradient(
    to bottom,
    #8a9a5b 0 6px,
    #c4b48a 6px 8px
  );
}

#nice h1 .content {
  display: inline;
  color: #5c4a32;
}

#nice h1:after {
  content: "";
  display: block;
  width: 48px;
  margin: 10px auto 0;
  border-bottom: 1px solid #8a9a5b;
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 8px;
  color: #8a9a5b;
  font-size: 15px;
  letter-spacing: 0.04em;
}

#nice h2 .prefix:before {
  counter-increment: zhujianh2;
  content: "简" counter(zhujianh2);
}

#nice h2 .content {
  display: inline;
  padding-left: 8px;
  color: #5c4a32;
  border-left: 3px solid #c4b48a;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 6px;
  height: 16px;
  margin-right: 8px;
  vertical-align: middle;
  background: repeating-linear-gradient(
    to bottom,
    #8a9a5b 0 4px,
    #c4b48a 4px 6px
  );
}

#nice h3 .content {
  display: inline-block;
  color: #5c4a32;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #6d5a40;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #4a3b2a;
}

#nice li section {
  color: #4a3b2a;
  font-weight: 400;
  line-height: 1.95;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border-left: 3px solid #8a9a5b;
  background: #f7f1e4;
  color: #6d5a40;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #6d5a40;
}

#nice a {
  color: #6b7a3d;
  font-weight: 500;
  border-bottom: 1px solid #c4b48a;
}

#nice strong {
  color: #5c4a32;
  font-weight: 700;
}

#nice em {
  color: #6d5a40;
}

#nice hr {
  margin: 1.8em auto;
  width: 56%;
  height: 8px;
  border: none;
  background: repeating-linear-gradient(
    to right,
    #8a9a5b 0 10px,
    #c4b48a 10px 12px
  );
}

#nice p code,
#nice li code {
  color: #5c4a32;
  background: #f3ead6;
  border-radius: 2px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: 1px solid #c4b48a;
}

#nice figcaption {
  color: #8a7760;
  font-size: 13px;
}

#nice table tr th {
  background: #efe4cc;
  color: #5c4a32;
  border-color: #c4b48a;
}

#nice table tr td {
  color: #4a3b2a;
  border-color: #ddd0b4;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #6b7a3d;
}
`;
