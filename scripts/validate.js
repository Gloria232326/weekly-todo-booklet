'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

function check(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

// 1. 基本 HTML 结构
check(/^<!DOCTYPE html>/i.test(html.trim()), '缺少 <!DOCTYPE html>');
check(/<html\s+lang="zh-CN">/i.test(html), '缺少 html lang="zh-CN"');
check(/<meta\s+charset="UTF-8"\s*\/>/i.test(html), '缺少 UTF-8 字符集声明');
check(/<meta\s+name="viewport"/i.test(html), '缺少 viewport 声明');
check(/<title>每日待办小册<\/title>/.test(html), '缺少页面标题');

// 2. 关键 DOM 节点
const ids = ['weekLabel', 'summary', 'days', 'currentView', 'historyView', 'historyList',
  'exportBtn', 'importBtn', 'importFile', 'toast'];
for (const id of ids) {
  check(html.includes(`id="${id}"`), `缺少必要节点 #${id}`);
}

// 3. 本周 / 历史两个标签页
check(html.includes('data-tab="current"') && html.includes('data-tab="history"'),
  '缺少本周记录 / 历史记录标签页');

// 4. 内嵌脚本语法与核心逻辑校验
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
check(scripts.length === 1, `预期 1 段内嵌脚本，实际 ${scripts.length} 段`);
new vm.Script(scripts[0], { filename: 'index.html:inline-script' });

const code = scripts[0];
check(code.includes('weekly_todo_booklet_v1'), '缺少 localStorage 存储键');
check(code.includes("var WEEKDAYS = ['周一','周二','周三','周四','周五','周六','周日']"),
  '缺少周一至周日的星期定义');
check(code.includes('disabled>'), '历史记录复选框未禁用（应为只读）');
check(/function esc\(/.test(code), '缺少 HTML 转义函数');
check(code.includes('JSON.stringify') && code.includes('JSON.parse'), '缺少 JSON 导出/导入逻辑');
check(code.includes('new Blob(') && code.includes('new FileReader()'), '缺少文件下载或读取实现');
check(code.includes('URL.revokeObjectURL'), '缺少下载链接释放逻辑');

// 5. 离线可用：不得依赖外部脚本或样式
check(!/<script[^>]+src=/i.test(html), '不应引用外部脚本');
check(!/<link[^>]+rel=["']stylesheet["']/i.test(html), '不应引用外部样式');
check(!/(?:src|href)=["']https?:\/\//i.test(html), '不应引用外部网络资源');

console.log('✅ 校验通过：HTML 结构、内嵌 JS 语法、核心功能与离线依赖均正常');
console.log(`   index.html: ${Buffer.byteLength(html, 'utf8')} bytes`);
