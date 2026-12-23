
// Accordion
document.querySelectorAll('.qa button').forEach(btn => {
  btn.addEventListener('click', () => {
    const qa = btn.parentElement;
    const ans = qa.querySelector('.answer');
    const isOpen = qa.classList.contains('open');
    document.querySelectorAll('.qa.open').forEach(openQa => {
      openQa.classList.remove('open');
      openQa.querySelector('.answer').style.maxHeight = null;
    });
    if (!isOpen) {
      qa.classList.add('open');
      ans.style.maxHeight = ans.scrollHeight + 'px';
    }
  });
});

// Placeholder destination URLs — replace here only.
const LINKS = {
  reserve: "https://www.triplesun.co.jp/shop/pages/guide",  // 予約・店舗案内（公式）
  consult: "https://www.triplesun.co.jp/shop/pages/guide",  // 通い方相談（公式案内・フリーコール）
  shops: "#shops",                                            // ページ内 料金・店舗
  home: "https://www.triplesun.co.jp/shop/products/ec_4638" // 自宅用陶板浴 商品ページ
};
document.querySelectorAll('[data-link]').forEach(a => {
  const key = a.dataset.link;
  const url = LINKS[key] || "#";
  a.href = url;
  if (url.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
});

// Progress + personalized pace check
const form = document.getElementById('paceForm');
const progressBar = document.getElementById('progressBar');
const resultBox = document.getElementById('resultBox');

function updateProgress() {
  let answered = 0;
  for (let i=1;i<=5;i++) if (form.querySelector(`input[name="q${i}"]:checked`)) answered++;
  progressBar.style.width = (answered/5*100) + '%';
}
const qpanels=[...form.querySelectorAll('.qpanel')];
const prevQuestionBtn=document.getElementById('prevQuestionBtn');
const questionCount=document.getElementById('questionCount');
let currentQuestion=0;
function showQuestion(index, scroll=false){
  currentQuestion=Math.max(0,Math.min(index,qpanels.length-1));
  qpanels.forEach((panel,i)=>panel.classList.toggle('active',i===currentQuestion));
  prevQuestionBtn.disabled=currentQuestion===0;
  questionCount.textContent=(currentQuestion+1)+' / '+qpanels.length;
  form.style.display='';
  resultBox.classList.remove('show');
  if(scroll) qpanels[currentQuestion].scrollIntoView({behavior:'smooth',block:'center'});
}
prevQuestionBtn.addEventListener('click',()=>showQuestion(currentQuestion-1,true));
document.getElementById('resultBackBtn').addEventListener('click',()=>showQuestion(qpanels.length-1,true));
form.querySelectorAll('input').forEach(input=>input.addEventListener('change',()=>{
  updateProgress();
  const panelIndex=qpanels.indexOf(input.closest('.qpanel'));
  setTimeout(()=>{
    if(panelIndex<qpanels.length-1) showQuestion(panelIndex+1,true);
    else diagnose();
  },260);
}));
showQuestion(0);

const paceResults = {
  A: {
    badge:'月1回ペース',
    title:'まずは、“気軽に一度”から。',
    body:'今のあなたには、陶板浴を生活の大きな予定にするより、まずは「自分に合うか知る時間」として取り入れるのがよさそうです。月1回なら、忙しい毎日にも無理なく置きやすいペース。',
    list:['初めての体験として取り入れやすい','季節の変わり目のセルフケアとして','次回を決めるより、まず心地よさを確かめる'],
    next:'次は、初回体験を一度。続けたいと思ったら、そのとき次のペースを考えれば大丈夫です。'
  },
  B: {
    badge:'月2〜3回ペース',
    title:'“たまに休む”を、少しだけ習慣に。',
    body:'温かい時間が少し欲しい。でも無理な予定は増やしたくない。そんな今のあなたには、月2〜3回くらいが生活に入りやすそうです。「気づいたらずっと休んでいない」を減らすための、小さな余白に。',
    list:['月の前半・後半など、自分なりのリズムを作る','季節の変わり目にゆるく続ける','平日が難しければ休日中心でも十分'],
    next:'まずは次の1か月に2回分だけ、休む予定を置いてみるイメージで。'
  },
  C: {
    badge:'週1回ペース',
    title:'毎週ひとつ、“自分を後回しにしない予定”を。',
    body:'あなたは、休む時間を意識して確保したほうが暮らしに馴染みそうなタイプ。週1回くらいを目安に、陶板浴を「疲れてから思い出すもの」ではなく、先に予定に入れるセルフケアとして考えてみてください。',
    list:['仕事帰りまたは休日に固定の時間を作る','“今週も一度休めた”という小さな区切りに','忙しい週ほど短時間でも予定を残しておく'],
    next:'通いやすい曜日や時間帯をスタッフに相談して、自分の定番をつくるのがおすすめです。'
  },
  D: {
    badge:'週2〜3回ペース',
    title:'温活を、“たまのご褒美”から日常へ。',
    body:'今のあなたは、陶板浴をかなり生活の近くに置きたいと感じているようです。週2〜3回なら、「まとまった時間に一気に休む」より、短い休息をこまめに置くイメージ。無理なく続けられる時間の取り方を相談しながら始めてみてください。',
    list:['短めの利用とゆったりした利用を使い分ける','平日＋休日など複数パターンを持つ','続けることが負担にならないペースを優先する'],
    next:'店舗スタッフと、生活リズムに合う通い方を具体的に相談してみてください。'
  },
  E: {
    badge:'週4回以上 / ご相談ペース',
    title:'かなり日常的に取り入れたいあなたへ。',
    body:'「できればかなり頻繁に温かい時間を取りたい」という今のあなた。週4回以上をイメージする方の中には、店舗へ頻繁に通うだけでなく、ご自宅に陶板浴を迎える選択をされる方もいらっしゃいます。',
    list:['店舗での高頻度利用が生活に合うか考える','自宅で使う場合の暮らし方も含めて比較する','費用・設置・使い方などはスタッフへ相談する'],
    next:'店舗利用と自宅導入、どちらがあなたの暮らしに合うかも含めて、ぜひスタッフへお気軽にご相談ください。'
  }
};

function timingSentence(v) {
  if (v==='weekday') return '「仕事帰りなど平日が通いやすい」と答えたあなたなら、帰宅前の切り替え時間として組み込むのが現実的です。';
  if (v==='weekend') return '「休日が通いやすい」と答えたあなたなら、予定を詰める前に“休む予定”を先に置いておくのがおすすめです。';
  if (v==='either') return '平日・休日どちらも選べるあなたは、固定しすぎず、その週の余白に合わせる続け方が向いています。';
  return '予定が読みにくいあなたは、“毎週○曜日”と決めるより、その週の予定が見えたら早めに休息枠を確保するのが続けやすそうです。';
}

function diagnose(){
  const vals = {};
  for (let i=1;i<=5;i++) {
    const el = form.querySelector(`input[name="q${i}"]:checked`);
    if (!el) {
      resultBox.classList.add('show');
      document.getElementById('resultBadge').textContent='あと少し';
      document.getElementById('resultTitle').textContent='5つすべて答えると、あなた向けにご提案できます。';
      document.getElementById('resultPersonal').textContent='どの質問も正解・不正解はありません。今の暮らしに近いものを選んでください。';
      document.getElementById('resultBody').textContent='';
      document.getElementById('resultList').innerHTML='';
      document.getElementById('resultNext').textContent='';
      resultBox.scrollIntoView({behavior:'smooth',block:'center'});
      return;
    }
    vals['q'+i] = el.value;
  }
  const q1=+vals.q1,q2=+vals.q2,q3=+vals.q3,q4=+vals.q4;
  const score=q1+q2+q3+q4;
  let key='A';
  if (score>=15 && q4===4) key='E';
  else if (score>=12) key='D';
  else if (score>=9) key='C';
  else if (score>=6) key='B';

  // Respect realistic availability: never recommend wildly above stated feasible frequency.
  if (q4===1 && ['C','D','E'].includes(key)) key='B';
  if (q4===2 && ['D','E'].includes(key)) key='C';
  if (q4===3 && key==='E') key='D';

  const r=paceResults[key];
  document.getElementById('resultBadge').textContent=r.badge;
  document.getElementById('resultTitle').textContent=r.title;
  document.getElementById('resultPersonal').textContent=timingSentence(vals.q5);
  document.getElementById('resultBody').textContent=r.body;
  document.getElementById('resultList').innerHTML=r.list.map(x=>`<li>${x}</li>`).join('');
  document.getElementById('resultNext').textContent=r.next + ' ※通い方はあくまで生活上の目安です。体調に不安がある場合は無理せず、必要に応じて医療機関へご相談ください。';
  form.style.display='none';
  resultBox.classList.add('show');
  resultBox.scrollIntoView({behavior:'smooth',block:'center'});
}

document.getElementById('resetBtn').addEventListener('click', () => {
  setTimeout(() => {
    progressBar.style.width='0%';
    showQuestion(0);
  },0);
});


// Store-first price selector
(function(){
  const tabs=[...document.querySelectorAll('.store-tab')];
  const pins=[...document.querySelectorAll('.map-pin')];
  const cards=[...document.querySelectorAll('.shop-card')];
  const map=document.getElementById('japanMap');
  const grid=document.getElementById('shopGrid');
  const back=document.getElementById('mapBack');
  function selectStore(index){
    tabs.forEach((tab,i)=>tab.classList.toggle('active',i===index));
    cards.forEach((card,i)=>card.classList.toggle('active',i===index));
    if(map) map.hidden=true;
    if(grid) grid.classList.remove('no-store');
    if(back) back.hidden=false;
  }
  tabs.forEach((tab,i)=>tab.addEventListener('click',()=>selectStore(i)));
  pins.forEach(pin=>pin.addEventListener('click',()=>selectStore(Number(pin.dataset.store))));
  if(back) back.addEventListener('click',()=>{
    tabs.forEach(tab=>tab.classList.remove('active'));
    cards.forEach(card=>card.classList.remove('active'));
    if(map) map.hidden=false;
    if(grid) grid.classList.add('no-store');
    back.hidden=true;
  });
})();

// Scroll fade-in
(function(){
  const targets = document.querySelectorAll('.section .wrap > div, .qpanel, .time-item, .oc-row, .step, .price-card, .shop-card, .gallery > div, .final-box');
  if (!('IntersectionObserver' in window)) return;
  targets.forEach(el => el.classList.add('fade-up'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold: .12});
  targets.forEach(el => io.observe(el));
})();


(function(){
  var btn=document.querySelector('.to-top');
  if(!btn) return;
  function onScroll(){ btn.classList.toggle('show', window.scrollY>600); }
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();
})();
