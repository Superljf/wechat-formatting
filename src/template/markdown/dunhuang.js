export default `/* 敦煌：石青、石绿、朱砂与泥金，取莫高窟壁画矿物色 */
#nice {
  counter-reset: dunhuangh2;
  color: #3f2f24;
  font-size: 15px;
  line-height: 1.9;
  letter-spacing: 0.03em;
  word-break: break-word;
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
}

#nice p {
  margin: 0.95em 0;
  color: #3f2f24;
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
  color: #8c3b24;
}

#nice h1 {
  margin: 1.7em 0 1em;
  text-align: center;
  font-size: 16px;
  letter-spacing: 0.1em;
}

#nice h1:before {
  content: "";
  display: block;
  width: 44px;
  height: 22px;
  margin: 0 auto 10px;
  border: 2px solid #c4a15a;
  border-bottom: none;
  border-radius: 22px 22px 0 0;
  background: linear-gradient(#f6ead6, #fffdf8);
}

#nice h1 .content {
  display: inline;
  padding: 0 4px 2px;
  color: #8c3b24;
}

#nice h1:after {
  content: "";
  display: block;
  width: 96px;
  height: 4px;
  margin: 10px auto 0;
  background: linear-gradient(90deg, #b5452a 0 33%, #c4a15a 33% 66%, #1f6f78 66% 100%);
}

#nice h2 {
  margin: 1.7em 0 0.75em;
  font-size: 16px;
}

#nice h2 .prefix {
  display: inline-block;
  margin-right: 8px;
  color: #c4a15a;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0;
  vertical-align: baseline;
}

#nice h2 .prefix:before {
  counter-increment: dunhuangh2;
  content: counter(dunhuangh2, decimal-leading-zero);
}

#nice h2 .content {
  display: inline;
  padding: 0 2px 3px;
  color: #1f6f78;
  border-bottom: 2px solid #c4a15a;
}

#nice h2 .suffix {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-left: 8px;
  vertical-align: middle;
  background: #b5452a;
  border: 1px solid #c4a15a;
}

#nice h3 {
  margin: 1.35em 0 0.5em;
  font-size: 16px;
}

#nice h3 .prefix {
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-right: 8px;
  vertical-align: middle;
  border: 2px solid #2f7d57;
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  background: #f6ead6;
}

#nice h3 .content {
  display: inline-block;
  color: #8c3b24;
}

#nice h4,
#nice h5,
#nice h6 {
  margin: 1.1em 0 0.4em;
  font-size: 16px;
  color: #6b4a32;
}

#nice ul,
#nice ol {
  margin: 0.8em 0;
  padding-left: 1.4em;
  color: #3f2f24;
}

#nice li section {
  color: #3f2f24;
  font-weight: 400;
  line-height: 1.9;
}

#nice .multiquote-1 {
  margin: 1.15em 0;
  padding: 12px 16px;
  border-top: 2px solid #c4a15a;
  border-left: 4px solid #1f6f78;
  background: #f6ead6;
  color: #6b4a32;
}

#nice .multiquote-1 p {
  margin: 0;
  color: #6b4a32;
}

#nice a {
  color: #1f6f78;
  font-weight: 500;
  border-bottom: 1px solid #c4a15a;
}

#nice strong {
  color: #b5452a;
  font-weight: 700;
}

#nice em {
  color: #6b4a32;
}

#nice hr {
  margin: 1.8em auto;
  width: 78%;
  height: 4px;
  border: none;
  background: linear-gradient(90deg, #b5452a 0 33%, #c4a15a 33% 66%, #1f6f78 66% 100%);
}

#nice p code,
#nice li code {
  color: #8c3b24;
  background: #f6ead6;
  border-radius: 3px;
  padding: 1px 6px;
  font-size: 14px;
}

#nice img {
  border: 3px solid #f6ead6;
  outline: 1px solid #c4a15a;
}

#nice figcaption {
  color: #8a7058;
  font-size: 13px;
}

#nice table tr th {
  background: #1f6f78;
  color: #f6ead6;
  border-color: #c4a15a;
}

#nice table tr td {
  color: #3f2f24;
  border-color: #e4d2b0;
  background: #fffdf8;
}

#nice .footnote-word,
#nice .footnote-ref {
  color: #b5452a;
}
`;
