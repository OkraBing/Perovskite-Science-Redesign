// 光学暗室的少量行为：把模型加载百分比变成进度线，其余交互仍由各页面脚本负责。
(function(){
  'use strict';
  const SEL='#labSceneStatus,[data-lab-model-status]';
  function sync(el){const m=/(\d+)%/.exec(el.textContent);if(m)el.style.setProperty('--dr-load',m[1]+'%');el.toggleAttribute('data-loading',/正在加载/.test(el.textContent));}
  new MutationObserver(list=>{const set=new Set();for(const r of list){const t=r.target.nodeType===1?r.target:r.target.parentElement;const own=t?.closest?.(SEL);if(own)set.add(own);for(const n of r.addedNodes)if(n.nodeType===1){if(n.matches(SEL))set.add(n);n.querySelectorAll(SEL).forEach(x=>set.add(x));}}set.forEach(sync);}).observe(document.documentElement,{subtree:true,childList:true,characterData:true});

  // 表单校验：不用浏览器自带的气泡，错误写在字段下面，改对了立刻消失。
  function reason(el){const v=el.validity;if(v.valueMissing)return '必填';if(v.badInput)return '只能填数字';if(v.rangeUnderflow)return '不能小于 '+el.min;if(v.rangeOverflow)return '不能大于 '+el.max;if(v.stepMismatch)return '最小刻度是 '+el.step;if(v.tooLong)return '最多 '+el.maxLength+' 个字';return el.validationMessage;}
  let first=null,seq=0;
  document.addEventListener('invalid',e=>{
    const el=e.target;if(!el.closest('#labPlanForm')||el.type==='radio')return;
    e.preventDefault();clear(el);
    const p=document.createElement('p');p.className='dr-field-error';p.id='drErr'+(++seq);p.textContent=reason(el);el.insertAdjacentElement('afterend',p);
    el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',p.id);el._drError=p;
    if(!first){first=el;setTimeout(()=>{first?.focus();first?.scrollIntoView({block:'center',behavior:'smooth'});first=null;});}
  },true);
  function clear(el){el._drError?.remove();el._drError=null;el.removeAttribute('aria-invalid');el.removeAttribute('aria-describedby');}
  document.addEventListener('input',e=>{const el=e.target;if(!el._drError)return;if(el.validity.valid)clear(el);else el._drError.textContent=reason(el);});

  // 确认弹窗：替代 window.confirm，按钮写清动作，默认焦点放在“取消”。
  window.DRDialog={confirm({title,body='',action='确定'}){return new Promise(resolve=>{
    const d=document.createElement('dialog');d.className='ui-dialog ui-dialog-size-compact ui-dialog-has-actions';d.setAttribute('aria-labelledby','drConfirmTitle');
    d.innerHTML='<header class="ui-dialog-header"><h2 class="ui-dialog-title" id="drConfirmTitle"></h2></header><div class="ui-dialog-body"><p></p></div><footer class="ui-dialog-footer"><button type="button" class="btn btn-ghost" value="no" autofocus>取消</button><button type="button" class="btn dr-danger" value="yes"></button></footer>';
    d.querySelector('h2').textContent=title;d.querySelector('p').textContent=body;d.querySelector('[value=yes]').textContent=action;
    d.addEventListener('click',e=>{if(e.target===d)d.close('no');const b=e.target.closest('button');if(b)d.close(b.value);});
    d.addEventListener('close',()=>{const ok=d.returnValue==='yes';d.remove();resolve(ok);});
    document.body.append(d);d.showModal();
  });}};

  // 任何被省略号截断的文字，悬停或聚焦时都能看到全文。
  function fullText(e){let n=e.target;for(let i=0;n&&n.nodeType===1&&i<4;i++,n=n.parentElement){if(n.scrollWidth>n.clientWidth+1&&getComputedStyle(n).textOverflow==='ellipsis'){if(!n.title&&!n.closest('[title]'))n.title=n.textContent.trim();return;}}}
  document.addEventListener('pointerover',fullText);document.addEventListener('focusin',fullText);
})();
