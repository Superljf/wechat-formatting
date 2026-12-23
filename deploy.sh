#!/usr/bin/env sh

# 确保脚本抛出遇到的错误
set -e

rm -rf build

# 生成静态文件
yarn build
