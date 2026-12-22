// 从 tokens.json 生成 tokens.css。用法：node assets/darkroom/build-tokens.cjs
const fs=require('node:fs'),path=require('node:path');
const t=JSON.parse(fs.readFileSync(path.join(__dirname,'tokens.json'),'utf8')),n=k=>k.replace(/\//g,'-');
const L=['/* 由 tokens.json 生成，不要手改。 */',':root {'];
for(const [k,v] of Object.entries(t.primitive))L.push(`  --dr-${n(k)}: ${v};`);
L.push('');for(const [k,v] of Object.entries(t.semantic)){if(!t.primitive[v])throw Error('未知引用 '+v);L.push(`  --${n(k)}: var(--dr-${n(v)});`);}
L.push('');for(const [k,v] of Object.entries(t.space))L.push(`  --dr-space-${k}: ${v}px;`);
for(const [k,v] of Object.entries(t.radius))L.push(`  --dr-radius-${k}: ${v}px;`);
for(const [k,[s,h,w]] of Object.entries(t.type))L.push(`  --type-${k}: ${w} ${s}px/${h}px var(${['data','metric'].includes(k)?'--mono':'--sans'});`);
for(const [k,v] of Object.entries(t.motion))L.push(`  --dr-motion-${k}: ${v}ms;`);
L.push('}','','/* 大屏一档：窗口宽于 1440px */','@media (width > 1440px) {','  :root {');
for(const [k,[s,h,w]] of Object.entries(t['type-large']))L.push(`    --type-${k}: ${w} ${s}px/${h}px var(${['data','metric'].includes(k)?'--mono':'--sans'});`);
L.push('  }','}','');fs.writeFileSync(path.join(__dirname,'tokens.css'),L.join('\n'));
