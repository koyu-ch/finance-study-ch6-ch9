'use strict';
const main = document.querySelector('#main');
const key = 'finance-study-v1';
let memory = {};
try { memory = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
function save() {
  try { localStorage.setItem(key, JSON.stringify(memory)); }
  catch { document.querySelector('#storage').hidden = false; }
}
const quizzes = [
 ['ch6','timeline','今天與一年後各存 100，年利率 8%。第二年末餘額是多少？',['216.00','224.64','233.28'],1],
 ['ch6','annuity','三筆等額款項在 t=0、1、2。這是哪種年金？',['普通年金','期初年金','永續年金'],1],
 ['ch6','growth','明年收 100，之後永續成長 2%。折現率 7%，現值是多少？',['1,428.57','2,000','2,040'],1],
 ['ch6','rates','APR 12%，每月複利，EAR 最接近多少？',['1%','12%','12.68%'],2],
 ['ch6','loans','固定總額攤還貸款隨時間經過，通常會出現什麼變化？',['利息比重下降','總付款增加','本金餘額上升'],0],
 ['ch9','npv','今天投入 100，一年後收 105，要求報酬率 10%。NPV 約是多少？',['−4.55','5.00','4.55'],0],
 ['ch9','payback','某案的普通回收期是 2.34 年，門檻是 2 年。依此法應如何判斷？',['接受','拒絕','需先算 IRR'],1],
 ['ch9','discounted','折現回收期如何處理每期現金流？',['先折現再累計','先累計再用末期折現','使用會計淨利'],0],
 ['ch9','aar','平均淨利 15,340，平均帳面價值 72,000。AAR 約為何？',['16.13%','21.31%','25%'],1],
 ['ch9','irr','投入 100，一年後收 110，要求報酬率 12%。依 IRR 法怎麼判斷？',['IRR 10%，接受','IRR 12%，接受','IRR 10%，拒絕'],2],
 ['ch9','irr-limits','兩個互斥專案中，A 的 IRR 較高，B 在要求報酬率下的正 NPV 較高。選哪個？',['A','B','兩個都選'],1],
 ['ch9','mirr','綜合法：t=0 投入 100、t=1 收 100、t=2 支出 25、t=3 收 50。融資與再投資利率均為 10%，MIRR 約是多少？',['10.00%','12.32%','41.72%'],1],
 ['ch9','mirr','使用講義的再投資法，t=2 的負現金流怎麼處理？',['折回 t=0','與其他非初始現金流一起累積到期末','直接忽略'],1],
 ['ch9','pi','初始投入 100，未來現金流現值 120，PI 是多少？',['0.83','1.20','20.00'],1]
];
const englishQuestions = [
  ['You deposit 100 today and another 100 one year from now at 8% annually. What is the future value at the end of year 2?'],
  ['Three equal payments occur at t=0, 1, and 2. What type of annuity is this?', ['Ordinary annuity', 'Annuity due', 'Perpetuity']],
  ['A growing perpetuity pays 100 next year and grows by 2% annually. What is its present value at a 7% discount rate?'],
  ['What is the effective annual rate (EAR) for a 12% annual percentage rate (APR), compounded monthly?'],
  ['What typically happens over time with a fixed-payment amortized loan?', ['Interest takes up a smaller share of each payment', 'The total payment increases', 'The outstanding principal increases']],
  ['An investment costs 100 today and pays 105 one year from now. The required return is 10%. What is its net present value (NPV)?'],
  ['A project has a payback period of 2.34 years and a payback cutoff of 2 years. What does the payback rule recommend?', ['Accept', 'Reject', 'Calculate IRR first']],
  ['How does the discounted payback method treat each cash flow?', ['Discount then accumulate', 'Accumulate then discount at the end', 'Use accounting net income']],
  ['Average net income is 15,340 and average book value is 72,000. What is the average accounting return (AAR)?'],
  ['A project costs 100 and pays 110 in one year. The required return is 12%. What does the internal rate of return (IRR) rule recommend?', ['IRR is 10%; accept', 'IRR is 12%; accept', 'IRR is 10%; reject']],
  ['Projects A and B are mutually exclusive. A has a higher IRR, but B has a higher positive NPV at the required return. Which should you choose?', ['A', 'B', 'Both projects']],
  ['Using the combination approach, find the modified internal rate of return (MIRR) for cash flows of −100, 100, −25, and 50 at t=0, 1, 2, and 3. The finance rate and reinvestment rate are both 10%.'],
  ['Under the reinvestment approach taught in the slides, how do you treat the negative cash flow at t=2?', ['Discount it back to t=0', 'Compound it to the terminal date with the other cash flows after t=0', 'Ignore it']],
  ['The initial investment is 100 and the present value of future cash flows is 120. What is the profitability index (PI)?']
];
function english(text) {
  return '<span lang="en">'+text+'</span>';
}
function topicTitle(unit) {
  return unit[1]+'<small class="term-title">'+english(vocabulary[unit[0]][0])+'</small>';
}
function termsMarkup(unit) {
  return '<section class="panel"><h2>英文專有名詞</h2><dl class="terms">'+
    vocabulary[unit[0]][1].map(([zh,en])=>'<div><dt>'+zh+'</dt><dd>'+english(en)+'</dd></div>').join('')+
    '</dl></section>';
}
function formulaMarkup(unit) {
  const notes = {
    payback: '假設下一期現金流在期內均勻發生。',
    'irr-limits': '交叉利率使兩個專案的淨現值相等，差額現金流的 NPV 為零。',
    mirr: '綜合法。n 是 t=0 到最後一期的間隔數。'
  };
  const note = notes[unit[0]];
  return '<div class="formula">'+unit[5].map(tex=>'<div class="math">'+
    katex.renderToString(tex, {displayMode:true,output:'mathml'})+'</div>').join('')+
    (note ? '<p class="meta">'+note+'</p>' : '')+'</div>';
}
function quizMarkup(question, i) {
  const [, , zh, options] = question;
  const [en, englishOptions] = englishQuestions[i];
  return '<fieldset class="panel"><legend>'+(i+1)+'. '+english(en)+'</legend><p>'+zh+'</p>'+
    options.map((option,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'">'+
      (englishOptions ? english(englishOptions[j])+'（'+option+'）' : option)+'</label>').join('')+
    '<p class="answer" hidden></p></fieldset>';
}
const number = new Intl.NumberFormat('zh-TW',{maximumFractionDigits:4});
function calcMarkup(ch) {
  if(ch === 'ch6') return '<label>模式 <select name="mode"><option value="fv">多筆終值 / Future Value (FV)</option><option value="pv">多筆現值 / Present Value (PV)</option><option value="ear">APR 換算 EAR</option></select></label><label>現金流（從 t=0 開始，逗號分隔）<input name="flows" value="100,100,0"></label><label>目標期數（終值用）<input name="period" type="number" min="0" step="1" value="2"></label><label>每年複利次數（EAR 用）<input name="times" type="number" min="1" step="1" value="12"></label>';
  return '<label>現金流（從 t=0 開始，逗號分隔）<input name="flows" value="-165000,63120,70800,91080"></label>';
}
function calculate(form,ch) {
  const raw = form.flows.value.split(',').map(v=>v.trim());
  const flows = raw.map(Number);
  const r = form.rate.valueAsNumber / 100;
  const mode = form.mode?.value;
  if (!Number.isFinite(r)) return '請輸入利率。';
  if (mode === 'ear') {
    const m = form.times.valueAsNumber;
    if (!Number.isInteger(m) || m < 1 || r/m <= -1) return '請確認複利次數與利率。';
    return 'EAR ＝ ' + number.format(Math.expm1(m*Math.log1p(r/m))*100) + '%';
  }
  if (r <= -1 || raw.some((v,i)=>!v || !Number.isFinite(flows[i]))) return '請輸入有效現金流，利率須大於 −100%。';
  const npv = rate=>flows.reduce((sum,v,i)=>sum+v/(1+rate)**i,0);
  if (mode === 'fv') {
    const t = form.period.valueAsNumber;
    if (!Number.isInteger(t) || t < flows.length-1) return '目標期數須為整數，且不得早於最後一筆現金流。';
    return '終值 ＝ '+number.format(flows.reduce((sum,v,i)=>sum+v*(1+r)**(t-i),0));
  }
  if (ch === 'ch6') return '現值 ＝ '+number.format(npv(r));
  let answer = 'NPV ＝ '+number.format(npv(r));
  if (flows[0]<0 && flows.slice(1).every(v=>v>=0) && flows.some(v=>v>0)) {
    let lo = -.9999999999;
    let hi = 1;
    while (hi<1e12 && npv(hi)>0) hi *= 2;
    if (npv(lo)>=0 && npv(hi)<=0) {
      for (let i=0;i<100;i++) {
        const mid = (lo+hi)/2;
        if (npv(mid)>0) lo=mid;
        else hi=mid;
      }
      answer += ' ｜ IRR ＝ '+number.format((lo+hi)*50)+'%';
    }
  }
  return answer;
}
const mirrLab = `<section class="panel">
  <h2>MIRR 三種方法</h2>
  <ul>
    <li><strong>折現法（<span lang="en">Discounting Approach</span>，PDF p.55）</strong>：把負現金流折回 t=0，正現金流留在原時點，再求調整後的 IRR。以示範的數字來看，現金流改成 −120.66、100、0、50。</li>
    <li><strong>再投資法（<span lang="en">Reinvestment Approach</span>，PDF p.56）</strong>：保留 t=0，其餘正、負現金流一律移到期末。示範的 t=3 淨額為 100×1.1²−25×1.1＋50＝143.50。</li>
    <li><strong>綜合法（<span lang="en">Combination Approach</span>，PDF p.57）</strong>：負數向左折現，正數向右複利。Excel 的 MIRR 函數用這個口徑。</li>
  </ul>
  <h3>動手算綜合法</h3>
  <p>先用預設值算一次。再只改再投資率，觀察哪一邊的金額變了。</p>
  <form id="mirr-calculator">
    <label>逐期現金流（從 t=0 開始，以逗號分隔，沒收支填 0）<input name="cashflows" value="-100,100,-25,50" required></label>
    <label>每期融資利率（<span lang="en">Finance Rate</span>）（%）<input name="finance" type="number" step="any" value="10" required></label>
    <label>每期再投資利率（<span lang="en">Reinvestment Rate</span>）（%）<input name="reinvest" type="number" step="any" value="10" required></label>
    <button>計算 MIRR</button>
    <output aria-live="polite"></output>
  </form>
</section>`;
function mirrResult(form) {
  const raw = form.elements.cashflows.value.split(/[,，]/).map(value => value.trim());
  const flows = raw.map(Number);
  const finance = form.elements.finance.valueAsNumber / 100;
  const reinvest = form.elements.reinvest.valueAsNumber / 100;
  if (raw.some((value, i) => !value || !Number.isFinite(flows[i])) ||
      !flows.some(value => value < 0) || !flows.some(value => value > 0)) {
    return ['請至少輸入一筆流入與一筆流出。'];
  }
  if (![finance, reinvest].every(rate => Number.isFinite(rate) && rate > -1)) {
    return ['兩種利率都須大於 −100%。'];
  }
  const n = flows.length - 1;
  let pv = 0;
  let fv = 0;
  flows.forEach((value, t) => {
    if (value < 0) pv += -value / (1 + finance) ** t;
    if (value > 0) fv += value * (1 + reinvest) ** (n - t);
  });
  const mirr = Math.expm1(Math.log(fv / pv) / n);
  if (![pv, fv, mirr].every(Number.isFinite) || pv <= 0 || fv <= 0) return ['數值超出可計算範圍。'];
  return [
    '① 流出折回 t=0，投入現值＝' + number.format(pv),
    '② 流入累積到 t=' + n + '，收入終值＝' + number.format(fv),
    '③ 開 ' + n + ' 次方後減 1，MIRR＝' + number.format(mirr * 100) + '%'
  ];
}
function bindMirr() {
  const form = document.querySelector('#mirr-calculator');
  if (!form) return;
  form.onsubmit = event => {
    event.preventDefault();
    const steps = mirrResult(form).map(step => {
      const row = document.createElement('div');
      row.textContent = step;
      return row;
    });
    form.querySelector('output').replaceChildren(...steps);
  };
}
function render() {
  const [id,requested = 'home',topic] = location.hash.slice(1).split('/');
  const ch = Object.hasOwn(chapters,id) ? id : 'ch6';
  const c = chapters[ch];
  const route = ['home','review','formulas','exam','progress','source'].includes(requested) ? requested : 'home';
  const href = path => '#'+ch+'/'+path;
  const active = test => test ? ' aria-current="page"' : '';
  const nav = [['home','章節首頁'],...(c.units.length?[['review','觀念複習'],['formulas','公式與計算'],['exam','跨章練習'],['progress','筆記與進度']]:[]),['source','來源與範圍']];
  document.querySelector('#chapters').innerHTML = Object.entries(chapters).map(([k,v])=>'<a'+active(k===ch)+' href="#'+k+'/home">第 '+Number(v.number)+' 章</a>').join('');
  document.querySelector('#sidebar').innerHTML = nav.map(([r,name])=>'<a'+active(r===route)+' href="'+href(r)+'">'+name+'</a>').join('')+'<div class="topic-links"><p>'+c.title+'</p>'+c.units.map(u=>'<a'+active(route==='review'&&topic===u[0])+' href="'+href('review/'+u[0])+'">'+topicTitle(u)+'</a>').join('')+'</div>';
  const done = c.units.filter(u=>memory[ch+'/'+u[0]]?.done).length;
  const headings = text=>'<p class="eyebrow">CHAPTER '+c.number+' / '+c.en+'</p><h1>'+text+'</h1>';
  const cards = '<div class="grid">'+c.units.map(u=>'<a class="tile" href="'+href('review/'+u[0])+'"><strong>'+topicTitle(u)+(memory[ch+'/'+u[0]]?.done?' ✓':'')+'</strong><span class="meta">'+u[2]+'</span></a>').join('')+'</div>';
  if (route==='source') {
    main.innerHTML = headings('來源與範圍')+'<div class="panel"><h2>教材</h2><p>'+c.source+'</p><p>'+c.scope+'</p><p>頁碼依上傳版本。投影片的定義、公式和算例用於課堂複習；情境變式與練習題為教學改編。</p></div>'+cards;
  } else if (route==='formulas' && c.units.length) {
    main.innerHTML = headings('公式與計算')+'<form class="panel" id="calculator">'+calcMarkup(ch)+'<label>利率（Interest Rate, %）<input required type="number" step="any" name="rate" value="'+(ch==='ch6'?8:12)+'"></label><button>計算</button><output aria-live="polite"></output></form>'+c.units.map(u=>'<section class="panel"><h2>'+topicTitle(u)+'</h2>'+formulaMarkup(u)+'<p class="meta">'+u[2]+'</p></section>').join('');
    const form = document.querySelector('#calculator');
    form.onsubmit = event => { event.preventDefault(); form.querySelector('output').textContent = calculate(form,ch); };
  } else if (route==='exam' && c.units.length) {
    main.innerHTML = headings('跨章練習')+'<p>第 6 章與第 9 章，包含 MIRR 與獲利指數。依目前教材設計，交卷後可看結果並回到對應主題。</p><form id="quiz">'+quizzes.map(quizMarkup).join('')+'<button>交卷核對</button><output aria-live="polite"></output></form>';
    const form = document.querySelector('#quiz');
    form.onsubmit = event => {
      event.preventDefault();
      const answers = new FormData(form);
      let score = 0;
      quizzes.forEach(([chapter,unit,question,options,correct],i)=>{
        const value = answers.get('q'+i);
        const right = value === String(correct);
        score += Number(right);
        const result = form.querySelectorAll('.answer')[i];
        result.innerHTML = (right?'答對':value===null?'未作答':'答錯')+'。答案是 '+(englishQuestions[i][1]?.[correct] ? english(englishQuestions[i][1][correct])+'（'+options[correct]+'）' : options[correct])+'。 <a href="#'+chapter+'/review/'+unit+'">回到觀念複習</a>';
        result.hidden = false;
      });
      form.querySelector('output').textContent = score+' / '+quizzes.length+' 題答對';
    };
  } else if (route==='progress' && c.units.length) {
    main.innerHTML = headings('筆記與進度')+'<p>已確認 '+done+'／'+c.units.length+' 個主題</p><progress value="'+done+'" max="'+c.units.length+'"></progress><p>筆記存在目前使用的瀏覽器。</p>'+c.units.map(u=>'<section class="panel"><h2><a href="'+href('review/'+u[0])+'">'+u[1]+'</a></h2><p data-note="'+u[0]+'"></p></section>').join('');
    main.querySelectorAll('[data-note]').forEach(p=>{p.textContent=memory[ch+'/'+p.dataset.note]?.note || '尚無筆記';});
  } else if (route==='review' && c.units.length) {
    const u = c.units.find(item=>item[0]===topic) || c.units[0];
    const [slug,title,pages,ask,explain,,example,variant,question,answer] = u;
    const m = memory[ch+'/'+slug] ||= {};
    main.innerHTML = headings(title)+'<p class="chapter-topic-en">'+english(vocabulary[slug][0])+'</p><p class="meta">'+pages+'</p><section class="panel"><h2>'+ask+'</h2><p>'+explain+'</p>'+formulaMarkup(u)+'</section>'+termsMarkup(u)+'<section class="panel"><h2>換個情境試試</h2><div class="actions"><button class="secondary" aria-pressed="true" id="original">示範</button><button class="secondary" aria-pressed="false" id="variant">換條件</button></div><p id="example">'+example+'</p></section><section class="panel"><h2>想一想</h2><p>'+question+'</p><details><summary>查看解析</summary><p>'+answer+'</p></details></section><section class="panel"><label for="notes"><strong>用自己的話寫下觀念</strong></label><textarea rows="4" id="notes"></textarea><p id="storage" hidden role="status">瀏覽器目前無法儲存。</p><button id="done" aria-pressed="'+Boolean(m.done)+'">'+(m.done?'已完成複習':'標記為已複習')+'</button></section>'+cards;
    if (slug === 'mirr') {
      main.querySelector('details').closest('section').insertAdjacentHTML('afterend', mirrLab);
      bindMirr();
    }
    const note = document.querySelector('#notes');
    note.value = m.note || '';
    note.oninput = ()=>{m.note=note.value;save();};
    for (const [x,y,content] of [['original','variant',example],['variant','original',variant]]) {
      document.querySelector('#'+x).onclick = () => {
        document.querySelector('#example').textContent = content;
        document.querySelector('#'+x).setAttribute('aria-pressed','true');
        document.querySelector('#'+y).setAttribute('aria-pressed','false');
      };
    }
    document.querySelector('#done').onclick = ()=>{m.done=!m.done;save();render();document.querySelector('#done').focus();};
  } else {
    main.innerHTML = '<section class="hero">'+headings(c.title)+'<p>'+c.scope+'</p>'+(c.units.length?'<p class="pill">'+done+'／'+c.units.length+' 個主題已複習</p><div class="actions"><a class="button" href="'+href('review')+'">開始複習</a><a class="button secondary" href="'+href('exam')+'">跨章練習</a></div>':'<a class="button secondary" href="'+href('source')+'">查看已收到的資料</a>')+'</section>'+(c.units.length?'<h2>複習主題</h2>'+cards:'');
  }
}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
render();
