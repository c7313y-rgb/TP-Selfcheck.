const MAIL_TO = '';
const CONCERNS = [
  '探究/PBLの進め方が不安','生徒の主体性を引き出しにくい','対話が一部の生徒に偏りがち','評価やルーブリックづくりが難しい','ICTやAIの使いどころに迷う','授業準備の負担が大きい','授業後の振り返りが続かない','同僚や管理職に相談しづらい'
];
const QUESTIONS = [
  {dim:'vision', label:'教育観・授業観', q:'自分が大切にしている教育観や生徒観を、同僚や管理職に説明できる。'},
  {dim:'vision', label:'教育観・授業観', q:'授業で何を育てたいのかを、知識・技能だけでなく姿勢や行動まで含めて言語化できる。'},
  {dim:'vision', label:'教育観・授業観', q:'日々の授業実践を振り返り、改善の根拠として残せている。'},
  {dim:'vision', label:'教育観・授業観', q:'自分の授業改善について、短く振り返る枠組みを持つ必要性を感じている。'},
  {dim:'interactive', label:'対話型・学習者主体', q:'生徒が主体的に考え、発言し、相互に学び合う場を意図的に設計できる。'},
  {dim:'interactive', label:'対話型・学習者主体', q:'講義中心になりすぎず、問い・対話・活動を授業に組み込めている。'},
  {dim:'interactive', label:'対話型・学習者主体', q:'生徒の発言の偏りや沈黙に気づき、授業中に調整できる。'},
  {dim:'interactive', label:'対話型・学習者主体', q:'フィードバックや相互評価を、単なる感想ではなく学びに結びつけられる。'},
  {dim:'pbl', label:'探究・PBL', q:'地域や社会のテーマを、授業の問い・活動に変換できる。'},
  {dim:'pbl', label:'探究・PBL', q:'探究学習で、生徒がどのような成果物や学びを残すか設計できる。'},
  {dim:'pbl', label:'探究・PBL', q:'外部の素材やゲストの学びを、単発で終わらせず次の学習につなげられる。'},
  {dim:'pbl', label:'探究・PBL', q:'実施前に短時間で試し、改善してから本番に臨む価値を感じる。'},
  {dim:'design', label:'授業設計・評価', q:'学習目標から評価方法を決め、その後に授業内容を設計する流れを意識している。'},
  {dim:'design', label:'授業設計・評価', q:'ルーブリックを使って、生徒の成果物や活動を評価できる。'},
  {dim:'design', label:'授業設計・評価', q:'評価が曖昧な探究・PBLでも、観点と水準を整理できる。'},
  {dim:'design', label:'授業設計・評価', q:'AIが生成した授業案を、学校の実情や生徒の様子に合わせて調整できる。'},
  {dim:'ai', label:'ICT・AI活用', q:'ICTや生成AIを、授業準備の時短だけでなく授業改善にも使いたい。'},
  {dim:'ai', label:'ICT・AI活用', q:'AIの提案を鵜呑みにせず、教育的に妥当か判断できる。'},
  {dim:'ai', label:'ICT・AI活用', q:'ICTやAIの活用が、教員負担の増加ではなく改善につながるイメージがある。'},
  {dim:'ai', label:'ICT・AI活用', q:'授業ログや生徒の振り返りを、次の授業改善に活かせている。'},
  {dim:'portfolio', label:'振り返り・共有', q:'生徒の振り返りを、面談や次の学びの支援につなげられる。'},
  {dim:'portfolio', label:'振り返り・共有', q:'自分自身の授業改善も、無理のない形で記録する必要性を感じる。'},
  {dim:'portfolio', label:'振り返り・共有', q:'学校内で、授業の成果や変化を説明できる材料を残せている。'},
  {dim:'portfolio', label:'振り返り・共有', q:'振り返りの記録が、監視ではなく成長支援に役立つと感じられる。'}
];
const DIMS = {
  vision:{name:'教育観・授業観', pain:'授業で大切にしたいことはあるものの、忙しさの中で整理する時間を取りづらい状態です。', change:'大切にしたい軸と気がかりを短く言葉にすると、次に見直すポイントが絞りやすくなります。'},
  interactive:{name:'対話型授業', pain:'問いづくりや発言の広げ方に迷いがあり、教室の対話を安定してつくりにくい状態です。', change:'問いを一つ変える、話し合いの役割を決めるなど、小さな調整から教室の対話を増やせます。'},
  pbl:{name:'探究・PBL', pain:'探究や実社会テーマの授業で、問いの立て方や活動の流れに迷いが出やすい状態です。', change:'テーマを小さく切り、成果物と振り返りを先に決めると、探究やPBLは進めやすくなります。'},
  design:{name:'設計・評価', pain:'目標・活動・評価がばらばらになりやすく、何を見取ればよいか迷いが出ています。', change:'目標、活動、評価を一枚で見直すだけでも、授業の設計はかなり整理できます。'},
  ai:{name:'ICT・AI活用', pain:'ICTやAIは気になる一方で、授業にどうなじませるか判断しづらい状態です。', change:'AIやICTは全部を変える道具ではなく、授業案を比べたり視点を増やしたりする補助として使えます。'},
  portfolio:{name:'振り返り・共有', pain:'授業後の振り返りや成果共有が後回しになり、改善の手がかりが散らばりやすい状態です。', change:'短いメモや生徒の声を少し残すだけでも、次の授業改善や校内共有につながります。'}
};
const PATHS = [
  {min:0,title:'まずは整理から: 気になっている場面を言葉にする',text:'不安が大きい状態です。全部を一度に変えようとせず、困りごとが出る場面を一つずつ言葉にするところから始めるのが合っています。',steps:['気になる場面を書く','困りごとを一つ選ぶ','相談先を決める','次の授業で一つ試す']},
  {min:45,title:'土台づくり: 1コマの流れを見直してみる',text:'授業改善への意欲があります。まずは1コマ分の目標・対話・評価を並べて見ると、優先して整えるポイントが見えてきます。',steps:['1コマを選ぶ','目標を言葉にする','対話の場面を足す','振り返りを書く']},
  {min:65,title:'実践を磨く: 小さく試して振り返る',text:'すでに土台があります。探究や対話の工夫を小さく試し、手応えを振り返りながら次の授業へつなげる段階です。',steps:['試したい工夫を決める','短時間で試す','生徒の反応を見る','次回へ調整する']},
  {min:82,title:'広げる段階: 実践を共有して支え合う',text:'ご自身の実践を他の先生と共有しやすい段階です。校内で言葉にしてみることで、周りの先生の困りごとにも寄り添いやすくなります。',steps:['実践を記録する','変化を共有する','同僚と振り返る','次の挑戦を決める']}
];
const form = document.getElementById('assessmentForm');
const scoreBtn = document.getElementById('scoreBtn');
const answerCount = document.getElementById('answerCount');
const progressText = document.getElementById('progressText');
const progressRing = document.getElementById('progressRing');
const concernChips = document.getElementById('concernChips');
const resultSection = document.getElementById('results');
let lastResult = null;
function renderConcerns(){concernChips.innerHTML=CONCERNS.map((c,i)=>`<label class="chip"><input type="checkbox" value="${c}" name="concern${i}"><span>${c}</span></label>`).join('');}
function renderQuestions(){form.innerHTML = QUESTIONS.map((item,i)=>`<fieldset class="q-card"><div class="q-meta"><span>${i+1}/24</span><span>${item.label}</span></div><h3>${item.q}</h3><div class="scale">${[1,2,3,4,5].map(v=>`<label><input type="radio" name="q${i}" value="${v}"><b>${v}</b><small>${['まだ不安','やや不安','普通','少しできる','できる'][v-1]}</small></label>`).join('')}</div></fieldset>`).join('');}
function getAnswers(){return QUESTIONS.map((_,i)=>{const el=form.querySelector(`input[name="q${i}"]:checked`);return el?Number(el.value):null;});}
function getSelectedConcerns(){return [...document.querySelectorAll('#concernChips input:checked')].map(el=>el.value);}
function updateProgress(){const answered=getAnswers().filter(v=>v!==null).length;const pct=Math.round(answered/QUESTIONS.length*100);answerCount.textContent=`${answered} / ${QUESTIONS.length} 問回答`;progressText.textContent=answered===0?'未回答です':answered===QUESTIONS.length?'診断できます':`${QUESTIONS.length-answered}問残っています`;progressRing.style.background=`conic-gradient(var(--teal) ${pct*3.6}deg,#e6eef6 0deg)`;progressRing.querySelector('span').textContent=`${pct}%`;scoreBtn.disabled=answered!==QUESTIONS.length;}
function compute(){const answers=getAnswers();const grouped={};QUESTIONS.forEach((q,i)=>{grouped[q.dim]??=[];grouped[q.dim].push(answers[i]);});const dimScores=Object.fromEntries(Object.entries(grouped).map(([k,vals])=>[k,Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*20)]));const total=Math.round(Object.values(dimScores).reduce((a,b)=>a+b,0)/Object.values(dimScores).length);return {answers,dimScores,total,concerns:getSelectedConcerns(),name:document.getElementById('teacherName').value.trim(),school:document.getElementById('schoolName').value.trim(),email:document.getElementById('teacherEmail').value.trim(),role:document.getElementById('teacherRole').value,date:new Date().toLocaleString('ja-JP')};}
function resultSummary(res){const path=PATHS.filter(p=>res.total>=p.min).at(-1);const weak=Object.entries(res.dimScores).sort((a,b)=>a[1]-b[1]).slice(0,3).map(([k,v])=>`${DIMS[k].name}:${v}/100`).join('、');const concerns=res.concerns.length?res.concerns.join('、'):'未選択';return `【教員セルフチェック結果】\nお名前: ${res.name||'未入力'}\n学校/所属: ${res.school||'未入力'}\n担当: ${res.role}\nメール: ${res.email||'未入力'}\n総合スコア: ${res.total}/100\n重点領域: ${weak}\n選択した悩み: ${concerns}\n今の状況に合う進め方: ${path.title}\n\n相談したいこと:\nセルフチェック結果を踏まえ、今の授業づくりで整理したい点と、次の一歩について相談したいです。`;}
function updateMailto(res){const subject=encodeURIComponent('【相談メモ】教員セルフチェック結果について');const body=encodeURIComponent(resultSummary(res));document.getElementById('mailtoBtn').href=`mailto:${MAIL_TO}?subject=${subject}&body=${body}`;}
function renderResult(res){lastResult=res;const path=PATHS.filter(p=>res.total>=p.min).at(-1);document.getElementById('resultTitle').textContent=`${res.name?res.name+'さんの':''}現在の状況：${path.title}`;document.getElementById('resultLead').textContent=`総合スコアは${res.total}/100です。これは優劣ではなく、今の授業づくりを振り返るための目安です。低い領域ほど、次の一歩を見つけやすいテーマです。`;document.getElementById('totalScore').textContent=res.total;const sorted=Object.entries(res.dimScores).sort((a,b)=>a[1]-b[1]);document.getElementById('barChart').innerHTML=Object.entries(res.dimScores).map(([k,v])=>`<div class="bar-row"><strong>${DIMS[k].name}</strong><div class="bar-track"><div class="bar-fill" style="width:${v}%"></div></div><b>${v}</b></div>`).join('');document.getElementById('painList').innerHTML=[...res.concerns.map(c=>`選択された悩み：${c}`),...sorted.slice(0,3).map(([k])=>DIMS[k].pain)].slice(0,6).map(t=>`<li>${t}</li>`).join('');document.getElementById('changeList').innerHTML=sorted.slice(0,4).map(([k])=>`<li>${DIMS[k].change}</li>`).join('');document.getElementById('pathTitle').textContent=path.title;document.getElementById('pathText').textContent=path.text;document.getElementById('pathSteps').innerHTML=path.steps.map((s,i)=>`<div><b>${i+1}</b><span>${s}</span></div>`).join('');updateMailto(res);resultSection.classList.remove('hidden');resultSection.scrollIntoView({behavior:'smooth',block:'start'});localStorage.setItem('tpSelfCheckResultV2',JSON.stringify(res));}
function csvEscape(v){return `"${String(v??'').replaceAll('"','""')}"`;}
function downloadCSV(){if(!lastResult)return;const dimKeys=Object.keys(DIMS);const rows=[['date','name','school','email','role','total','concerns',...dimKeys.map(k=>DIMS[k].name)], [lastResult.date,lastResult.name,lastResult.school,lastResult.email,lastResult.role,lastResult.total,lastResult.concerns.join(' / '),...dimKeys.map(k=>lastResult.dimScores[k])]];const csv='\ufeff'+rows.map(r=>r.map(csvEscape).join(',')).join('\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='teacher_tp_selfcheck_result.csv';a.click();URL.revokeObjectURL(url);}
function showToast(msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.appendChild(el);setTimeout(()=>el.remove(),2200);}
renderConcerns();renderQuestions();form.addEventListener('change',updateProgress);scoreBtn.addEventListener('click',()=>renderResult(compute()));document.getElementById('resetBtn').addEventListener('click',()=>{localStorage.removeItem('tpSelfCheckResultV2');location.reload();});document.getElementById('printBtn').addEventListener('click',()=>window.print());document.getElementById('downloadCsv').addEventListener('click',downloadCSV);document.getElementById('copySummary').addEventListener('click',async()=>{if(!lastResult)return;try{await navigator.clipboard.writeText(resultSummary(lastResult));showToast('結果要約をコピーしました');}catch(e){alert(resultSummary(lastResult));}});const saved=localStorage.getItem('tpSelfCheckResultV2');if(saved){try{renderResult(JSON.parse(saved));}catch(e){}}updateProgress();
