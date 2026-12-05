const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');

function page() {
  const element = () => ({
    value: '', children: [], textContent: '',
    append(...items) { this.children.push(...items); },
    replaceChildren(...items) { this.children = items; },
    addEventListener(type, cb) { this[type] = cb; }
  });
  const nodes = Object.fromEntries(['search', 'category', 'time', 'recipes', 'count'].map(id => [id, element()]));
  nodes.category.value = 'all'; nodes.time.value = '0';
  vm.runInNewContext(source, { document: {
    getElementById: id => nodes[id], createElement: element
  }});
  return { nodes, search(term) {
    nodes.search.value = term; nodes.search.input();
    return nodes.recipes.children.filter(card => card.children.length).map(card => card.children[0].textContent);
  }};
}

test('Persian, Arabic and plain spacing variants match the same ingredients', () => {
  const p = page();
  for (const term of ['تخم‌مرغ', 'تخم مرغ', 'تخممرغ']) {
    assert.deepEqual(p.search(term), ['املت گوجه', 'پنکیک ساده']);
  }
  assert.deepEqual(p.search('پنكيك'), ['پنکیک ساده']);
  assert.deepEqual(p.search('خِيار'), ['سالاد شیرازی', 'ماست و خیار']);
});

test('combined category and time filters remain effective', () => {
  const p = page();
  p.nodes.category.value = 'صبحانه'; p.nodes.time.value = '20';
  assert.deepEqual(p.search('تخم مرغ'), ['املت گوجه']);
  assert.deepEqual(p.search('<script>'), []);
  assert.equal(p.nodes.count.textContent, '0 دستور پیدا شد');
  p.nodes.category.value = 'all'; p.nodes.time.value = '0';
  assert.equal(p.search('').length, 6);
});
