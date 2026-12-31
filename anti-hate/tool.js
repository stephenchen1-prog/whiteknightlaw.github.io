const ASIAN=window.PAGE.asian;
if(ASIAN&&location.search.includes("view=grant"))location.replace("/proof-of-bias/full"+location.search);
const $=i=>document.getElementById(i),FULL="/proof-of-bias/full";
const I={en:0,zh:1,ko:2};
const VOICE={en:"en-US",es:"es-US",zh:"zh-CN",ru:"ru-RU",bn:"bn-BD",ht:"ht-HT",ko:"ko-KR",ar:"ar-EG",ur:"ur-PK",fr:"fr-FR",pl:"pl-PL"};
const NATIVE={en:"English",es:"Español",zh:"中文",ru:"Русский",bn:"বাংলা",ht:"Kreyòl Ayisyen",ko:"한국어",ar:"العربية",ur:"اردو",fr:"Français",pl:"Polski"};
const ENG={en:"English",es:"Spanish",zh:"Chinese",ru:"Russian",bn:"Bengali",ht:"Haitian Creole",ko:"Korean",ar:"Arabic",ur:"Urdu",fr:"French",pl:"Polish"};
const MT=["zh","ko","es","ru","ar","fr","pl"];
let L="en",FZ=false,A={},step=0;
const t=a=>a[I[L]]||(MORE[L]&&MORE[L][KEY.indexOf(a[0])])||(NEW[L]&&NEW[L][a[0]])||a[0];
const yn=[["Yes","是","예"],["No","不是","아니요"]];
const Q=[
 {k:"danger",q:["Are you in danger right now?","您现在有危险吗？","지금 위험한 상황입니까?"],o:yn},
 {k:"role",q:["Who did this happen to?","事情发生在谁身上？","누구에게 일어난 일입니까?"],o:[["Me","我本人","본인"],["My family","我的家人","가족"],["I saw it happen","我是目击者","목격했습니다"]],en:["It happened to me","It happened to my family member","I am a witness"]},
 {k:"type",q:["What happened?","发生了什么事？","무슨 일이 있었습니까?"],o:[["Hit, pushed or attacked","被打、被推或被袭击","맞거나 밀치거나 공격당함"],["Threatened","受到威胁","협박당함"],["Insulted or harassed","被辱骂或骚扰","모욕이나 괴롭힘"],["Property damaged","财物被破坏","재산 피해"],["Refused service or treated unfairly","被拒绝服务或不公平对待","서비스 거부나 부당한 대우"]],en:["Physical attack","Threat of violence","Verbal harassment","Property damage","Refused service or unfair treatment"]},
 {k:"place",q:["Where was it?","在什么地方？","어디에서였습니까?"],o:[["Street or park","街上或公园","거리나 공원"],["Subway or bus","地铁或公交车","지하철이나 버스"],["Store or restaurant","商店或餐馆","상점이나 식당"],["Work or school","工作场所或学校","직장이나 학교"],["Home or building","住所或楼里","집이나 건물"]],en:["Street or park","Public transit","Store or restaurant","Work or school","Residence"]},
 {k:"boro",q:["Which borough?","在哪个区？","어느 자치구입니까?"],o:[["Queens","皇后区","퀸스"],["Brooklyn","布鲁克林","브루클린"],["Manhattan","曼哈顿","맨해튼"],["Bronx","布朗克斯","브롱크스"],["Staten Island","史泰登岛","스태튼아일랜드"]],en:["Queens","Brooklyn","Manhattan","Bronx","Staten Island"]},
 {k:"street",q:["What street or address?","在哪条街或什么地址？","어느 거리나 주소입니까?"],f:"text"},
 {k:"when",q:["What day did it happen?","是哪一天发生的？","언제 일어났습니까?"],f:"date"},
 {k:"desc",q:["Tell me what happened, in your own words. You can talk or type.","请用您自己的话告诉我经过。可以说，也可以打字。","무슨 일이 있었는지 편하게 말씀하거나 입력하세요."],f:"long",mic:true},
 {k:"words",q:["What exact words did they say? You can skip this.","对方具体说了什么话？可以跳过。","상대가 정확히 뭐라고 했습니까? 건너뛰어도 됩니다."],f:"long",mic:true,skip:true},
 {k:"hurt",q:["Was anyone hurt?","有人受伤吗？","다친 사람이 있습니까?"],o:yn},
 {k:"proof",q:["Any witnesses, cameras or photos? You can skip this.","有目击者、摄像头或照片吗？可以跳过。","목격자, 카메라, 사진이 있습니까? 건너뛰어도 됩니다."],f:"long",mic:true,skip:true},
 {k:"name",q:["Your name?","您的姓名？","성함이 어떻게 되십니까?"],f:"text"},
 {k:"phone",q:["A phone number or email where they can reach you?","可以联系到您的电话或电子邮件？","연락받을 전화번호나 이메일은?"],f:"text"}];
const W={
 hi:["I will ask one question at a time, then write the report in English. I send nothing until you say yes.","我会一次问一个问题，然后写好英文报告。您同意之前，我不会发送任何内容。","한 번에 하나씩 묻고 영어 신고서를 만듭니다. 동의하기 전에는 아무것도 보내지 않습니다."],
 fz:["","如果您讲福州话或其他福建话，打字或讲普通话即可。打 911 时请说 “Fuzhounese”。",""],
 e911:["Call 911 now. Say your language and ask for an interpreter.","请马上打 911。说 “Chinese” 并要求翻译。","지금 911에 전화하세요. “Korean”이라고 말하고 통역을 요청하세요."],
 next:["Next","下一步","다음"],skip:["Skip","跳过","건너뛰기"],speak:["🎤 Tap and talk","🎤 点击说话","🎤 누르고 말하기"],stop:["Stop","停止","중지"],
 micn:["Your browser's speech service turns your voice into text.","您的浏览器语音服务会把语音转成文字。","브라우저의 음성 서비스가 말을 글로 바꿉니다."],
 ready:["Your report is ready. Read it, then send.","您的报告写好了。请看一遍，然后发送。","신고서가 준비되었습니다. 읽어 보고 보내세요."],
 send:["✉️ Send to police and state (opens your email)","✉️ 发送给警方和州政府（打开您的邮箱）","✉️ 경찰과 주 정부에 보내기 (이메일이 열립니다)"],
 sent:["I pressed send","我已经按了发送","전송을 눌렀습니다"],
 police:["An email is not a police complaint. Call or visit your precinct and ask for a complaint number.","电子邮件不等于正式报案。请致电或前往警察分局，要求取得报案编号。","이메일은 정식 신고가 아닙니다. 경찰서에 전화하거나 방문해 접수 번호를 받으세요."],
 num:["Do you have a police complaint number? Type it, or skip.","您有警方报案编号吗？请输入，或跳过。","경찰 접수 번호가 있습니까? 입력하거나 건너뛰세요."],
 also:["These also apply to you. Each button copies your report; paste it into the form.","以下也适用于您。每个按钮会复制您的报告，请粘贴到表格里。","다음도 해당됩니다. 버튼을 누르면 신고서가 복사되니 양식에 붙여 넣으세요."],
 flow:["What happens next:\n1. The precinct records the complaint and gives a number, often within a day.\n2. A detective usually calls within a day or two. The Hate Crime Task Force is told if bias is possible.\n3. A victim advocate may follow up in 24 to 48 hours.\n4. If there is an arrest, the District Attorney decides the charges.","接下来的流程：\n1. 警察分局登记报案并给出编号，通常一天内。\n2. 警探一般在一两天内来电。如涉及偏见，会通知仇恨犯罪专案组。\n3. 受害人服务人员可能在 24 至 48 小时内跟进。\n4. 如有人被捕，由地方检察官决定控罪。","다음 절차:\n1. 경찰서가 신고를 접수하고 번호를 줍니다 (보통 하루 안).\n2. 형사가 보통 하루 이틀 안에 연락합니다. 편견 동기가 있으면 증오범죄 전담반에 통보됩니다.\n3. 피해자 지원 담당자가 24~48시간 안에 연락할 수 있습니다.\n4. 체포되면 지방검사가 혐의를 결정합니다."],
 cal:["📅 Add my follow-up reminders","📅 添加跟进提醒","📅 후속 조치 알림 추가"],
 fu:["✉️ Email a follow-up","✉️ 发跟进邮件","✉️ 후속 이메일 보내기"],
 foot:["Free. Saves nothing. Not legal advice. Computer translation.","免费。不保存任何内容。不是法律意见。电脑翻译，如有不清楚请找人核对。","무료. 저장하지 않습니다. 법률 자문이 아닙니다. 컴퓨터 번역입니다."],
 other:["All other languages and options","其他语言和更多功能","다른 언어와 추가 기능"],
 tr:["Translating into English…","正在翻译成英文……第一次需要下载约 110 MB，建议用 Wi-Fi。","영어로 번역 중… 처음에는 약 110MB를 내려받습니다. Wi-Fi를 권장합니다."],
 nosk:["Send without translating","不翻译，直接继续","번역 없이 계속"],
 orig:["⬇️ Download my original words (backup)","⬇️ 下载我的原话（备份）","⬇️ 내 원문 내려받기 (백업)"],
 yesD:["To send, tap the microphone and say “yes send it”.","要发送，请按话筒，然后说“确认发送”。","보내려면 마이크를 누르고 “보내 주세요”라고 말하세요."],
 yesM:["🎤 Say it to send","🎤 说“确认发送”","🎤 “보내 주세요” 말하기"],
 yesT:["Send without speaking","不说话，直接发送","말하지 않고 보내기"],
 nope:["I did not hear the exact words. Nothing was sent. Try again.","没有听到确认的话，尚未发送。请再试一次。","확인하는 말을 듣지 못했습니다. 보내지 않았습니다. 다시 해 주세요."],
 ok:["Sent to:","已发送至：","다음으로 보냈습니다:"],
 mail:["Your email is opening. Press send there.","正在打开您的邮箱，请在邮箱里按发送。","이메일이 열립니다. 거기에서 전송을 누르세요."],
 vol:["🙋 Ask a volunteer to check this (native speaker or lawyer)","🙋 请志愿者核对（母语者或律师）","🙋 자원봉사자 확인 요청 (원어민 또는 변호사)"],
 voln:["This emails your report to White Knight Law. We are still gathering volunteers, so a reply may take days. Do not wait to report.","这会把您的报告发给 White Knight Law。志愿者仍在招募中，回复可能需要几天。报案请不要等。","신고서가 White Knight Law로 전송됩니다. 자원봉사자를 모으는 중이라 며칠 걸릴 수 있습니다. 신고는 미루지 마세요."],
 join:["I want to volunteer","我想做志愿者","자원봉사 하기"],
 has:["I installed the free form filler","我已安装免费的自动填表工具","무료 자동 입력 도구를 설치했습니다"],
 how:["Set up automatic form filling (one time)","设置自动填表（只需一次）","자동 양식 입력 설정 (한 번만)"],
 sfT:["I can send the two New York State forms for you. First answer these.","我可以替您提交两份纽约州表格。请先回答以下问题。","뉴욕주 양식 두 개를 대신 제출해 드릴 수 있습니다. 먼저 다음에 답해 주세요."],
 sfR:["I think it was because of my race","我认为是因为我的种族","인종 때문이라고 생각합니다"],
 sfO:["I think it was because of my ethnicity or where I am from","我认为是因为我的族裔或来自的国家","민족이나 출신 국가 때문이라고 생각합니다"],
 sfA:["The victim is Asian, and the state may contact me about services","受害人是亚裔；州政府可以就服务事宜联系我","피해자는 아시아계이며, 주 정부가 지원 서비스 관련으로 연락해도 됩니다"],
 sfG:["Yes, submit both forms now","是，现在提交两份表格","네, 두 양식을 지금 제출합니다"],
 sfW:["Sending. This takes up to a minute.","正在提交，最多需要一分钟。","제출 중입니다. 최대 1분 걸립니다."],
 sfOk:["Submitted. The state police and Human Rights Division forms were received. The Division may draft a formal complaint for you to sign.","已提交。州警察和人权司的表格均已收到。人权司可能会起草正式投诉书请您签字。","제출되었습니다. 주 경찰과 인권국 양식이 접수되었습니다. 인권국에서 정식 진정서를 작성해 서명을 요청할 수 있습니다."],
 sfNo:["At least one form did not go through. Use the links below to send it yourself.","至少有一份表格未能提交。请用下面的链接自行提交。","하나 이상의 양식이 제출되지 않았습니다. 아래 링크로 직접 제출해 주세요."],
 who:["Talk to a real person. Say your language to ask for an interpreter.","找真人帮忙。请说 “Chinese” 要求翻译。","사람과 직접 통화하세요. “Korean”이라고 말하면 통역을 요청할 수 있습니다."],
 sh:["📞 Crime victim hotline, 24 hours (Safe Horizon)","📞 罪案受害人热线，24小时 (Safe Horizon)","📞 범죄 피해자 상담 전화, 24시간 (Safe Horizon)"],
 ny:["📞 New York State hate hotline, weekdays 9 to 5","📞 纽约州仇恨事件热线，工作日 9 点至 5 点","📞 뉴욕주 증오 신고 전화, 평일 9시-5시"],
 hc:["📞 NYPD Hate Crime Task Force","📞 纽约市警察局仇恨犯罪专案组","📞 NYPD 증오범죄 전담반"],
 sp:["State Police hate crime tip form","州警察仇恨犯罪举报表格","주 경찰 증오범죄 제보 양식"]};
const NEW={"zh": {"Why do you think it happened?": "您认为事情为什么发生？", "My race or color": "我的种族或肤色", "My ethnicity or where I am from": "我的族裔或来自的国家", "My religion": "我的宗教", "My sexual orientation or gender": "我的性取向或性别", "A disability": "残障", "I am not sure": "我不确定"}, "ko": {"Why do you think it happened?": "왜 이런 일이 일어났다고 생각합니까?", "My race or color": "인종이나 피부색", "My ethnicity or where I am from": "민족이나 출신 국가", "My religion": "종교", "My sexual orientation or gender": "성적 지향이나 성별", "A disability": "장애", "I am not sure": "잘 모르겠습니다"}};
if(!ASIAN)Q.splice(Q.findIndex(q=>q.k==="hurt"),0,{k:"why",q:["Why do you think it happened?"],o:[["My race or color"],["My ethnicity or where I am from"],["My religion"],["My sexual orientation or gender"],["A disability"],["I am not sure"]],en:["Race or color","Ethnicity or national origin","Religion","Sexual orientation or gender","Disability","Not sure"]});
W.auto=["Automatic translation is not available in this language. Your words stay in your language, and an interpreter will be needed."];
const CAL=[["Has a detective called? If not, call your precinct","警探来电了吗？如没有，请致电警察分局","형사 연락이 왔나요? 없으면 경찰서에 전화"],["Last days to tell police, for victim money","申请赔偿金：报警期限快到了","피해자 보상: 경찰 신고 기한 임박"],["Ask for an update on your report","查询报案进展","신고 진행 상황 문의"],["City rights complaint: one year deadline is near","市人权投诉：一年期限快到了","시 인권 진정: 1년 기한 임박"]];
function say(x,me){const d=document.createElement("div");d.className="msg"+(me?" me":"");d.textContent=x;$("chat").append(d);d.scrollIntoView({block:"nearest"});if(!me&&SOUND&&window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang=VOICE[L];speechSynthesis.speak(u)}}
let SOUND=false,REC=null;
function el(tag,text,cls,fn){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;if(fn)e.onclick=fn;$("ask").append(e);return e}
function link(text,href,cls){const a=el("a",text,"btn "+(cls||""));a.href=href;if(href.startsWith("http")){a.target="_blank";a.rel="noopener"}return a}
const clear=()=>{$("ask").replaceChildren();if(REC){REC.onresult=null;REC.abort();REC=null}};
function begin(l,f){L=l;FZ=!!f;SOUND=true;document.documentElement.lang=VOICE[L];document.documentElement.dir=L==="ar"||L==="ur"?"rtl":"ltr";$("chat").replaceChildren();$("foot").textContent=t(W.foot);say(t(W.hi)+(FZ?"\n\n"+W.fz[1]:"")+(L==="en"||MT.includes(L)?"":"\n\n"+t(W.auto)));ask()}
function start(){clear();$("chat").replaceChildren();A={};step=0;document.documentElement.dir="ltr";say("Choose your language · Elija su idioma · 请选择语言 · 언어를 선택하세요");
 for(const l of window.PAGE.langs){el("button",NATIVE[l],"go",()=>begin(l)).dataset.l=l;if(ASIAN&&l==="zh")el("button","福建话 / 福州话","go",()=>begin("zh",true))}
 if(ASIAN)link("More languages · 其他语言",FULL);else el("button","More languages · Más idiomas · 其他语言","",others)}
function others(){clear();for(const o of OTHER)el("button",o[1],"",()=>card(o));el("button","←","small",()=>start())}
function card([code,name,english,rtl,lines]){clear();const d=document.createElement("div");d.className="msg";d.dir=rtl?"rtl":"ltr";
 d.textContent=(lines||["Hate crime help","I need an interpreter.","If you are in danger, call 911 and say the name of your language: "+english+".","New York State hate and bias line: 1-844-662-4283. Ask for an interpreter.","Write down, in your own language, the date, time, place, what happened and the exact words used."]).join("\n\n");$("ask").append(d);
 link("911","tel:911","red");link("1-844-662-4283","tel:+18446624283","go");el("button","←","small",others)}
function answer(q,value,shown){A[q.k]=value;say(shown,true);
 if(q.k==="danger"&&value===0){say(t(W.e911));clear();link("911","tel:911","red");el("button",t(W.next),"",()=>{step++;ask()});return}
 step++;ask()}
function ask(){clear();const q=Q[step];if(!q)return report();say(t(q.q));setTimeout(()=>step&&window.scrollTo(0,document.body.scrollHeight),50);
 if(q.o){q.o.forEach((o,i)=>el("button",t(o),"",()=>answer(q,i,t(o))));}
 else{const i=el(q.f==="long"?"textarea":"input","");if(q.f==="date")i.type="date";i.setAttribute("aria-label",t(q.q));if(q.f==="long")i.rows=3;
  const R=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(q.mic&&R){const b=el("button",t(W.speak),"",()=>{if(REC){REC.stop();return}const r=new R();r.lang=VOICE[L];r.continuous=true;r.onresult=e=>i.value=[...e.results].map(x=>x[0].transcript).join(" ");r.onend=()=>{REC=null;b.textContent=t(W.speak)};window.speechSynthesis?.cancel();REC=r;b.textContent=t(W.stop);r.start()});el("p",t(W.micn),"m")}
  el("button",t(W.next),"go",()=>{const v=i.value.trim();if(v)answer(q,v,v);else if(q.skip)answer(q,"",t(W.skip))});
  if(q.skip)el("button",t(W.skip),"",()=>answer(q,"",t(W.skip)))}
 if(step)el("button","←","small",()=>{step--;delete A[Q[step].k];while($("chat").lastChild&&!$("chat").lastChild.classList.contains("me"))$("chat").lastChild.remove();$("chat").lastChild?.remove();$("chat").lastChild?.remove();ask()})}
let TR=null,TEXT="",ORIG="",LIVE=false;
if(location.protocol!=="file:")fetch("/api/send-report").then(r=>r.ok?r.json():{}).then(j=>LIVE=!!j.live).catch(()=>{});
async function english(list){
 if(!TR){const m=await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5");TR=m.pipeline("translation","Xenova/opus-mt-"+L+"-en",{dtype:"q8"}).catch(e=>{TR=null;throw e})}
 const tr=await TR,out=[];
 for(const x of list){if(!x){out.push("");continue}
  const parts=x.match(/[^。！？!?.؟\n]+[。！？!?.؟\n]*/g)||[x],done=[];
  for(const p of parts)done.push((await tr(p.trim()))[0].translation_text);
  out.push(done.join(" "))}
 return out}
function save(name,body,type){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([body],{type}));a.download=name;a.click()}
const to=()=>["hctf@nypd.org","civil.rights@ag.ny.gov"].concat(A.boro===0?["HateCrimes@queensda.org"]:[]);
const mail=(addr,subj,body)=>"mailto:"+addr+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
let EN={},RUN=0;
async function report(){clear();const run=++RUN,pick=k=>{const q=Q.find(q=>q.k===k);return q.en?q.en[A[k]]:A[k]};
 const raw=[A.desc,A.words,A.proof].map(x=>x||"");let done=raw,ok=L==="en";
 if(!ok&&MT.includes(L)){say(t(W.tr));const stop=new Promise(r=>{el("button",t(W.nosk),"",()=>r(null));setTimeout(()=>r(null),180000)});
  const got=await Promise.race([english(raw).catch(()=>null),stop]);if(run!==RUN)return;if(got){done=got;ok=true}clear()}
 const lang=FZ?"Fuzhounese, written in Chinese":ENG[L];
 const [d,w,p]=done;EN={d,w,p};
 ORIG=L==="en"?"":Q.map(q=>{const v=A[q.k];return v===undefined||v===""?null:t(q.q)+"\n"+(q.o?t(q.o[v]):v)}).filter(Boolean).join("\n\n");
 TEXT=["Report of a possible hate crime or bias incident","",pick("role"),"Name: "+A.name,"Contact: "+A.phone,"Date of incident: "+A.when,"What happened: "+pick("type"),"Location: "+pick("place")+", "+A.street+", "+pick("boro"),"Anyone hurt: "+(A.hurt===0?"Yes":"No")+(ASIAN?"":"\nPossible motive, as I understand it: "+pick("why")),"",
 "Description"+(L==="en"?"":ok?" (computer translation from "+lang+"; original below; interpreter needed)":" (NOT translated, written in "+lang+"; interpreter needed)")+":",d,w?"\nExact words said:\n"+w:"",p?"\nWitnesses, cameras, photos:\n"+p:"",ORIG&&ok?"\nOriginal words:\n"+raw.filter(Boolean).join("\n"):"",ORIG&&ok?"WARNING: computer translation can confuse who did or said what. Rely on the original words and confirm with an interpreter.":"","","I ask that this be recorded and reviewed for possible bias motivation. Please reply with a complaint or reference number and tell me the next step."].join("\n");
 say(t(W.ready));el("pre",TEXT).lang="en";
 if(ORIG)el("button",t(W.orig),"",()=>save("my-original-report.txt","\ufeff"+ORIG,"text/plain;charset=utf-8"));
 el("p",to().join("\n"),"m").style.whiteSpace="pre";
 say(t(W.yesD));
 const R=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(R)el("button",t(W.yesM),"go",()=>{if(REC)return;window.speechSynthesis?.cancel();const r=new R();r.lang=VOICE[L];r.onresult=e=>{if(isYes(e.results[0][0].transcript))send();else say(t(W.nope))};r.onend=()=>{REC=null};REC=r;r.start()});
 el("button",t(W.yesT),R?"":"go",send);
 volunteer();
 el("button","←","small",()=>{RUN++;step--;$("chat").lastChild.remove();ask()})}
function isYes(x){const n=v=>v.toLowerCase().replace(/[^\p{L}\p{M}]/gu,"");return({en:["yes send it","yes send"],zh:["确认发送","確認發送","確认发送"],ko:["보내 주세요","네 보내 주세요"],es:["sí envíalo","si envialo","sí envíelo"],ru:["да отправить","да отправь"],bn:["হ্যাঁ পাঠান"],ht:["wi voye li"],ar:["نعم أرسل","نعم ارسل"],ur:["ہاں بھیج دیں"],fr:["oui envoyez","oui envoie"],pl:["tak wyślij"]})[L].map(n).includes(n(x))}
function people(){el("p",t(W.who),"m");link(t(W.sh),"tel:+18006214673");link(t(W.ny),"tel:+18446624283");link(t(W.hc),"tel:+18884404283")}
function volunteer(){people();const lang=FZ?"Fuzhounese":ENG[L];
 el("p",t(W.voln),"m");link(t(W.vol),mail("sc@whiteknightlaw.org","Volunteer check request ("+lang+")","Please have a native speaker or lawyer check this report. I agree to share it with a volunteer.\n\n"+TEXT+(ORIG?"\n\nMy original answers:\n"+ORIG:"")))}
let SENDING=false;
async function send(){if(SENDING)return;SENDING=true;
 if(LIVE){try{const r=await fetch("/api/send-report",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({confirmed:true,report:TEXT,queens:A.boro===0,date:A.when,contact:A.phone})});if(r.ok){SENDING=false;say(t(W.ok)+"\n"+to().join("\n"));return after(true)}}catch{}}
 SENDING=false;say(t(W.mail));clear();link("✉️",mail(to().join(","),"Possible hate crime report, "+A.when,TEXT),"go");el("button",t(W.sent),"",()=>after());location.href=mail(to().join(","),"Possible hate crime report, "+A.when,TEXT)}
const copy=()=>navigator.clipboard?.writeText(TEXT).catch(()=>{});
function after(auto){clear();if(!auto)say(t(W.sent),true);say(t(W.police));link("911","tel:911","red");say(t(W.num));const i=el("input","");i.setAttribute("aria-label",t(W.num));
 const go=()=>{A.num=i.value.trim();plan()};el("button",t(W.next),"go",go)}
function plan(){clear();if(A.num)say(A.num,true);say(t(W.flow));say(t(W.also));
 const also=[["https://forms.ny.gov/s3/DHR-Bias-Incident-Form",["State hate and bias form (can be anonymous)","州仇恨与偏见表格（可匿名）","주 혐오·편견 신고 양식 (익명 가능)"]]];
 if([2,3,4].includes(A.place))also.push(["https://www.nyc.gov/site/cchr/about/report-discrimination.page",["City Human Rights Commission (within 1 year)","市人权委员会（一年内）","시 인권위원회 (1년 이내)"]]);
 if(A.role!==2)also.push(["https://ovs.ny.gov/victim-compensation",["Money for victims: tell police within 1 week","受害人赔偿金：须在一周内报警","피해자 보상금: 1주 안에 경찰 신고"]]);
 if(ASIAN)also.push(["https://stopaapihate.org/report-hate/",["Stop AAPI Hate (community record)","Stop AAPI Hate（社区记录）","Stop AAPI Hate (지역사회 기록)"]]);
 also.splice(1,0,["https://forms.ny.gov/s3/Hate-Crime-Tips",W.sp]);
 let has=false;try{has=localStorage.getItem("pobFiller")==="1"}catch{}
 const fill=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({name:A.name,contact:A.phone,role:A.role,type:A.type,place:A.place,street:A.street,city:Q.find(q=>q.k==="boro").en[A.boro],date:A.when,text:TEXT}))));
 const links=also.map(([u,n])=>{const a=link(t(n),u);a.onclick=copy;return [a,u]});
 const set=()=>links.forEach(([a,u])=>{if(u.startsWith("https://forms.ny.gov/"))a.href=has?u+"#pob="+fill:u});set();
 if(ASIAN)stateSubmit();
 const c=el("button",(has?"☑ ":"☐ ")+t(W.has),"small",()=>{has=!has;try{localStorage.setItem("pobFiller",has?"1":"0")}catch{}c.textContent=(has?"☑ ":"☐ ")+t(W.has);set()});
 link(t(W.how),"/proof-of-bias/autofill").target="_blank";
 el("button",t(W.cal),"go",ics);
 volunteer();link(t(W.join),"mailto:sc@whiteknightlaw.org?subject="+encodeURIComponent("I want to volunteer (Proof of Bias)"),"small");
 link(t(W.fu),"mailto:hctf@nypd.org?subject="+encodeURIComponent("Follow-up on hate crime report "+(A.num||A.when))+"&body="+encodeURIComponent("I am following up on my report about an incident on "+A.when+" at "+A.street+"."+(A.num?" Complaint number: "+A.num+".":" I do not yet have a complaint number.")+" Please tell me who is handling it and what happens next.\n\n"+A.name+"\n"+A.phone))}
async function stateSubmit(){let live=false;try{live=(await (await fetch("/api/submit-forms")).json()).live===true}catch{}
 if(!live||A.sent)return;say(t(W.sfT));const on={};
 const box=(k,label)=>{const b=el("button","☐ "+t(label),"small",()=>{on[k]=!on[k];b.textContent=(on[k]?"☑ ":"☐ ")+t(label)})};
 box("race",W.sfR);box("origin",W.sfO);box("ok",W.sfA);
 const go=el("button",t(W.sfG),"go",async()=>{const bias=["race","origin"].filter(k=>on[k]);if(!bias.length||!on.ok)return;go.disabled=true;say(t(W.sfW));let good=false;
  try{const r=await (await fetch("/api/submit-forms",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({confirmed:true,name:A.name,contact:A.phone,role:A.role,type:A.type,place:A.place,street:A.street,city:Q.find(q=>q.k==="boro").en[A.boro],date:A.when,text:TEXT,bias,outreach:true,followup:true})})).json();good=!!(r.forms&&r.forms.dhr.submitted&&r.forms.police.submitted)}catch{}
  A.sent=true;say(t(good?W.sfOk:W.sfNo))})}
function ics(){const day=(base,n)=>{const d=new Date(base);d.setDate(d.getDate()+n);return d.toISOString().slice(0,10).replace(/-/g,"")},now=new Date().toISOString().slice(0,10);
 const ev=[[day(now,2),CAL[0]],[day(A.when,6),CAL[1]],[day(now,14),CAL[2]]];
 if([2,3,4].includes(A.place))ev.push([day(A.when,330),CAL[3]]);
 const s="BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//WKL//ProofOfBias//EN\r\n"+ev.filter(e=>e[0]>=day(now,0)).map((e,i)=>"BEGIN:VEVENT\r\nUID:pob"+i+"-"+Date.now()+"@whiteknightlaw.org\r\nDTSTAMP:"+day(now,0)+"T000000Z\r\nDTSTART;VALUE=DATE:"+e[0]+"\r\nSUMMARY:"+t(e[1])+"\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:"+t(e[1])+"\r\nTRIGGER:PT9H\r\nEND:VALARM\r\nEND:VEVENT\r\n").join("")+"END:VCALENDAR\r\n";
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([s],{type:"text/calendar"}));a.download="follow-up.ics";a.click()}
$("leave").onclick=()=>{window.speechSynthesis?.cancel();$("chat").replaceChildren();$("ask").replaceChildren();location.replace("https://www.google.com")};
start();
{const b=$("ask").querySelector('button[data-l="'+new URLSearchParams(location.search).get("lang")+'"]');b?.click()}
