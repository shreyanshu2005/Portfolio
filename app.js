const tabs={about:'About',experience:'Experience',skills:'Skills',projects:'Projects',education:'Education',training:'Certificates',research:'Research',achievements:'Achievements',resume:'Résumé'};
const base='https://github.com/shreyanshu2005/';
const demos = {
 traffic: 'https://btip-whilefalse.netlify.app/',
 flexyadd: 'https://flexyadd.onrender.com/app/',
 forecast: 'https://stock-prediction-using-cnn-lstm-qwsiksndgkdqzwxfahenrd.streamlit.app/',
 pharmlink: 'https://pharmlink-ccgs.vercel.app/'
};
function demoLink(asset, title, className) {
 const url = demos[asset];
 return url ? `<a class="${className}" href="${url}" aria-label="Open ${title} live app">Open live app</a>` : '';
}
const projects=[
 ['Bengaluru Traffic Intelligence Platform (BTIP)','Data science','traffic','Our team analyzed 298,000+ traffic violation records to map hotspots and guide enforcement planning.','HDBSCAN · Forecasting · Optimization','Gridlock_HACKEARTH'],
 ['Kavach Care','Computer vision','kavach','An elderly-safety prototype that detects falls and fire, captures an evidence image, and alerts family members through WhatsApp.','Python · OpenCV · YOLO',null],
 ['flexyAdd','Full stack','flexyadd','A finance tracker that turns Android UPI notifications into categorized records and keeps loans to friends separate from everyday spending.','Django REST Framework · PostgreSQL','flexyAdd'],
 ['PharmLink','Full stack','pharmlink','A healthcare platform for booking appointments and asking health questions. Its retrieval-augmented generation (RAG) assistant cites passages from medical PDFs.','RAG · React · Flask · LangChain · Pinecone · MongoDB','Pharmlink'],
 ['QBEAST-DL','Forecasting','forecast','A CNN-LSTM forecasts the next closing price for Indian equities. Monthly retraining and market regimes inform a five-class trading signal.','CNN-LSTM · Time series · Python','Stock-prediction-using-CNN-LSTM'],
 ['QBEAST AI','Forecasting','svr','A walk-forward support vector regression pipeline produces stock forecasts and tests trading signals across three allocation strategies.','SVR · scikit-learn · NautilusTrader','Stock-prediction-using-SVR']
];
const credentials = [
 {file:'iit-jodhpur', institute:'IIT Jodhpur', title:'AI/ML engineering internship', detail:'11 May – 10 July 2026 · Supervised by Prof. Sandeep Kumar Yadav. I worked on forecasting financial time series, preparing market data and evaluating trading signals.'},
 {file:'iit-roorkee', institute:'iHUB DivyaSampark, IIT Roorkee', title:'Computer Science Engineering with Specialization in Data Science & Artificial Intelligence', detail:'Professional certification program conducted by iHUB DivyaSampark at IIT Roorkee in association with Intellipaat.'}
];
const roorkee = credentials.find(c => c.file === 'iit-roorkee');
const sections={
 experience:[['May – July 2026 · IIT Jodhpur','AI/ML engineering internship','Worked on data-quality reporting and validation across stock symbols, including source comparisons and failure triage. Developed forecasting workflows with monthly retraining and walk-forward backtests.']],
 skills:[['Analysis','Data science','Python, NumPy, pandas, SQL, exploratory data analysis and Tableau.'],['Modeling','Machine learning','Support vector regression, CNN-LSTM forecasting, clustering and model evaluation.'],['Language models','Retrieval-augmented generation (RAG)','On PharmLink, I used sentence embeddings and Pinecone vector search to retrieve medical PDF passages for answers with source citations. <a class="textlink" href="#projects/pharmlink">Read the PharmLink case study</a>'],['Engineering','Applications & tools','OpenCV, YOLO, Django REST Framework, React, Node.js, PostgreSQL, MongoDB and Git.']],
 education:[['Degree in progress','VIT Bhopal University','Integrated M.Tech in Computer Science and Engineering, specializing in Data Science.'] ,['Professional certification',roorkee.institute,`${roorkee.title}. In association with Intellipaat. <a class="textlink" href="assets/${roorkee.file}.png">View certificate</a>`],['Coursework','Selected subjects','Deep Learning, Data Mining, Probability and Statistics, Database Management Systems, and Parallel and Distributed Computing.']],
 training:[['Professional training','Data Science, Machine Learning & AI','Completed a Data Science, Machine Learning and AI course through Intellipaat.']],
 research:[['Manuscript','Failure monitoring for retrieval-augmented generation','A research manuscript exploring calibrated, trustworthy failure monitoring for systems that generate answers from retrieved documents.']],
 achievements:[['Team While False','Flipkart Gridlock 2.0','Ranked 803rd among approximately 35,000 participants, with a perfect 100/100 in Round 1. Our team built the Bengaluru Traffic Intelligence Platform.'],['Problem solving','200 days of LeetCode','Earned the 200-day LeetCode badge through consistent algorithm and data structure practice.']],
 resume:[['Education','Integrated M.Tech · CSE (Data Science)','VIT Bhopal University'],['Experience','AI/ML engineering internship · IIT Jodhpur','Data-quality validation, financial forecasting pipelines and backtest evaluation.'],['Projects','Selected work','Bengaluru Traffic Intelligence, Kavach Care, flexyAdd, PharmLink, QBEAST-DL and QBEAST AI.'],['Skills','Technical toolkit','Python, SQL, pandas, scikit-learn, OpenCV, Django, PostgreSQL, Tableau and RAG (LangChain and Pinecone).']]
};
const main=document.querySelector('main'),nav=document.querySelector('nav');
nav.innerHTML=Object.entries(tabs).map(([id,label])=>`<a href="#${id}">${label}</a>`).join('');
function render(){
 const [key,slug]=location.hash.slice(1).split('/');
 const tab=Object.hasOwn(tabs,key)?key:'about';
 nav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=tabs[tab]+' | Shreyanshu Kunwar';
 if(tab==='about') showHome();
 else if(tab==='training') showCredentials();
 else if(tab==='projects'){
  const project=projects.find(p=>p[2]===slug);
  if(project) showCase(project); else showDirectory();
 }else main.innerHTML=`<section class="page"><h1>${tabs[tab]}</h1><p class="lead">${({experience:'Applied work in data quality and financial forecasting.',skills:'The tools and methods I use across my projects.',education:'Academic background and areas of study.',training:'Additional study beyond my degree.',research:'Manuscript work on retrieval-augmented generation.',achievements:'Competition results and coding milestones.',resume:'Shreyanshu Kunwar · Data science and machine learning'})[tab]}</p>${tab==='resume'?'<div class="actions" style="margin:0 0 25px"><a download class="btn primary" href="Shreyanshu_Kunwar_Resume.pdf">Download résumé (PDF)</a></div>':''}${sections[tab].map(([type,title,detail])=>`<article class="row"><span class="kicker">${type}</span><div><h3>${title}</h3><p>${detail}</p></div></article>`).join('')}</section>`;
 if(tab==='experience') main.insertAdjacentHTML('beforeend','<a class="textlink" href="#training">View internship certificate</a>'+related('Forecasting projects',['forecast','svr']));
 window.scrollTo(0,0);
}
const studies={
 traffic:{label:'Traffic hotspot map',intro:'Where should traffic teams focus when violations are scattered across an entire city?',steps:[['Map the patterns','Cluster nearby violations with HDBSCAN to identify recurring hotspots.'],['Forecast demand','Combine Prophet and LSTM forecasts to study changes in violation activity.'],['Plan deployment','Use an integer optimization model to explore enforcement allocation in a digital twin.']],result:'Team While False placed 803rd in Flipkart Gridlock 2.0 after scoring 100/100 in Round 1.'},
 kavach:{label:'Fall detection illustration',intro:'How can a home monitoring system recognize a fall and give family members useful context?',steps:[['Detect a person','Use pose keypoints and bounding-box geometry to identify a potential fall.'],['Check the event','Track posture across consecutive frames and monitor fire-colored regions in the camera feed.'],['Send evidence','Save an evidence image and notify family members through WhatsApp.']],result:'The prototype connects camera-based detection and family alerts in one workflow.'},
 flexyadd:{label:'UPI import workflow',intro:'A payment message records money moving. A personal budget also needs to know why it moved.',steps:[['Import','Forward Android UPI payment messages to the transaction parser.'],['Classify','Extract transaction details. Keep money lent to friends and repayments in a separate ledger.'],['Review','Explore spending trends by category and compare them with monthly budgets.']],result:'Loans and repayments can be tracked without inflating income or spending totals.'},
 pharmlink:{label:'Appointment booking screen',intro:'I built PharmLink to bring doctor discovery, appointment booking and document-backed health information into one patient experience. Doctors and administrators manage visits through their own dashboards.',steps:[['Embed the question','The Flask service uses the all-MiniLM-L6-v2 sentence transformer to represent a patient’s question as a vector.'],['Find relevant passages','Pinecone compares the question vector with indexed passages from the project’s medical PDFs and returns similar text.'],['Generate a cited answer','The language model uses the retrieved text to answer with source citations. When the search finds no relevant material, the assistant says so and suggests booking a doctor.']],result:'Patients can find a doctor by specialty, reserve a slot and pay through Razorpay. The Express API connects bookings to MongoDB and uses Google Calendar to create Meet links.'},
 forecast:{label:'ABB forecast report',intro:'How does a next-day closing-price forecast behave when the model sees market history one day at a time?',steps:[['Build a sequence','Create rolling windows from historical prices, volume and technical features.'],['Forecast and recalibrate','Use a CNN-LSTM hybrid for next-day predictions, with monthly retraining and calibration.'],['Evaluate signals','Combine forecast slope and acceleration with market regimes and backtest the resulting signals.']],result:'The pipeline produces predicted-versus-actual diagnostics and backtest reports. ABB and Britannia were used for end-to-end runs.'},
 svr:{label:'Support vector regression illustration',intro:'What happens when the same model signals are tested under different capital allocation rules?',steps:[['Fit the model','Train a support vector regression model and update it in a monthly walk-forward loop.'],['Generate signals','Combine the forecast trajectory and market regime to generate five levels of trading signal.'],['Replay trades','Compare fixed-quantity, capital-based and portfolio strategies, with NautilusTrader backtesting support.']],result:'Separate prediction files and trade logs make it possible to examine forecast error independently of simulated strategy returns.'}
};
const pathFor=p=>'#projects/'+p[2];
function card(p){
 const [title,category,asset,summary,stack]=p;
 return `<article class="card"><a class="cover" href="${pathFor(p)}" aria-label="Read ${title} case study"><img loading="lazy" src="assets/${asset}.webp" alt="${studies[asset].label}"></a><div class="card-body"><span class="topic">${category}</span><h3><a href="${pathFor(p)}">${title}</a></h3><p>${summary}</p><div class="tags">${stack.split(' · ').map(x=>'<span>'+x+'</span>').join('')}</div><div class="card-links"><a class="textlink" href="${pathFor(p)}">Read case study</a>${demoLink(asset,title,"textlink")}</div></div></article>`;
}
function related(title,ids){
 return `<section class="section"><div class="section-head"><h2>${title}</h2></div><div class="cards">${projects.filter(p=>ids.includes(p[2])).map(card).join('')}</div></section>`;
}
function showCredentials(){
 main.innerHTML = `<section class="page"><h1>Certificates</h1><div class="credentials">${credentials.map(c=>`<article class="credential"><a href="assets/${c.file}.png" aria-label="Open ${c.institute} certificate"><img src="assets/${c.file}.png" alt="${c.institute} certificate issued to Shreyanshu Kunwar"></a><div><span class="kicker">${c.institute}</span><h2>${c.title}</h2><p>${c.detail}</p><a class="textlink" href="assets/${c.file}.png">Open original image</a></div></article>`).join('')}</div></section>`;
}
function showHome(){
 main.innerHTML=`<section class="landing"><div class="identity"><span class="kicker">VIT Bhopal / Data Science / Machine Learning</span><h1>Shreyanshu<br><i>Kunwar</i></h1><p>At IIT Jodhpur, I spent my summer testing stock forecasts. In Bengaluru’s traffic data, my team looked for the intersections where enforcement could make a difference.</p><div class="actions"><a class="btn primary" href="#projects">Explore my projects</a><a class="btn" href="Shreyanshu_Kunwar_Resume.pdf" download>Download résumé</a></div></div><figure class="folio"><div class="papers"><img class="back" src="assets/iit-roorkee.png" alt=""><img class="front" src="assets/iit-jodhpur.png" alt="My summer internship letter from IIT Jodhpur"></div><figcaption><span>Summer at IIT Jodhpur, 2026</span><a href="#training">View certificates</a></figcaption></figure></section>
 <section class="spotlight" aria-labelledby="spot-title"><div class="spot-copy"><span class="spot-label">Featured project · Healthcare AI</span><h2 id="spot-title">PharmLink</h2><p>Find a doctor, book a visit, or ask a health question and see which medical document supports the answer.</p><div class="actions"><a class="btn primary" href="#projects/pharmlink">Read case study</a><a class="btn" href="${demos.pharmlink}">Open live app</a></div></div><a class="spot-preview" href="#projects/pharmlink" aria-label="Explore the PharmLink booking experience"><img src="assets/pharmlink.webp" alt="PharmLink appointment booking screen"></a></section>
 <section class="section"><div class="section-head"><h2>Selected work</h2><a class="textlink" href="#projects">All six projects</a></div><div class="work-list">${[projects[0],projects[2],projects[1]].map(p=>`<a class="work-item" href="${pathFor(p)}"><img src="assets/${p[2]}.webp" alt=""><div><span class="topic">${p[1]}</span><h3>${p[0]}</h3><p>${p[3]}</p></div><span class="work-link">Case study</span></a>`).join('')}</div></section>
 <section class="section bio"><div><h2>About me</h2><img class="bio-photo" src="assets/shreyanshu.webp" width="480" height="480" loading="lazy" alt="Shreyanshu Kunwar"></div><div><p>I’m studying for an Integrated M.Tech in Computer Science and Engineering at VIT Bhopal, with a specialization in Data Science. I’m working toward a career as a data scientist.</p><p>I completed an AI/ML engineering internship at IIT Jodhpur in summer 2026. I checked the quality of market data and tested stock forecasts by training on earlier prices and evaluating predictions on later ones.</p><p>On PharmLink, I worked on the retrieval-augmented generation (RAG) assistant that finds relevant passages in medical PDFs and cites them in its answers.</p><p>I also practice data structures and algorithms in Java and earned the 200-day LeetCode badge.</p><a class="textlink" href="https://github.com/shreyanshu2005">GitHub · @shreyanshu2005</a></div></section>`;
}
let category='All',query='';
let liveOnly = false;
function showDirectory(){
 main.innerHTML='<section class="page"><span class="kicker">Portfolio</span><h1>Project archive</h1><p class="lead">Explore the problem, methods and outcome behind each build.</p><label class="searchbox">Search projects<input type="search" placeholder="Try Python, forecasting or UPI" id="search"></label><div class="filters"></div><label class="live-filter"><input type="checkbox" id="live-only"> Has live app</label><p id="count" role="status"></p><div class="cards"></div></section>';
 const input=main.querySelector('#search');input.value=query;
 const liveFilter = main.querySelector('#live-only');
 liveFilter.checked = liveOnly;
 liveFilter.onchange = () => {
  liveOnly = liveFilter.checked;
  update();
 };
 const filters=main.querySelector('.filters');
 for(const name of ['All',...new Set(projects.map(p=>p[1]))]){
  const b=document.createElement('button');b.className='filter';b.textContent=name;filters.append(b);b.onclick=()=>{category=name;update()};
 }
 function update(){
  const matches=projects.filter(p=>(!liveOnly || demos[p[2]])&&(category==='All'||p[1]===category)&&[p[0],p[1],p[3],p[4],studies[p[2]].intro].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  for(const b of filters.children){b.classList.toggle('selected',category===b.textContent);b.setAttribute('aria-pressed',String(category===b.textContent))}
  main.querySelector('#count').textContent=matches.length+' of '+projects.length+' projects';
  main.querySelector('.cards').innerHTML=matches.length?matches.map(card).join(''):'<div class="empty"><p>No matching projects.</p><button class="filter" id="reset">Clear search and filters</button></div>';
  const reset=main.querySelector('#reset');if(reset)reset.onclick=()=>{category='All';query='';input.value='';liveOnly=false;liveFilter.checked=false;update();input.focus()};
 }
 input.oninput=()=>{query=input.value;update()};update();
}
function showCase(p){
 const [title,category,asset,summary,stack,repo]=p,s=studies[asset];
 document.title=title+' | Shreyanshu Kunwar';
 main.innerHTML=`<section class="page case"><a class="textlink" href="#projects">All projects</a><div class="case-layout"><div><span class="kicker">${category}</span><h1>${title}</h1><p class="lead">${s.intro}</p><div class="tags">${stack.split(' · ').map(x=>'<span>'+x+'</span>').join('')}</div><div class="case-actions">${demoLink(asset,title,"btn primary")}${repo?`<a class="btn" href="${base+repo}">GitHub repository</a>`:''}</div></div><figure><button id="zoom" aria-label="Enlarge project preview"><img src="assets/${asset}.webp" alt="${s.label}"></button><figcaption>${s.label} · Select to enlarge</figcaption></figure></div><h2>${asset==='pharmlink'?'How the RAG assistant answers':'How it works'}</h2><div class="steps">${s.steps.map(([t,d])=>`<article><h3>${t}</h3><p>${d}</p></article>`).join('')}</div><aside class="outcome"><h3>Outcome</h3><p>${s.result}</p></aside><a class="textlink" href="${pathFor(projects[(projects.indexOf(p)+1)%projects.length])}">Next case study · ${projects[(projects.indexOf(p)+1)%projects.length][0]}</a><dialog aria-label="Enlarged project preview"><button class="btn close">Close preview</button><img src="assets/${asset}.webp" alt="${s.label}"></dialog></section>`;
 const d=main.querySelector('dialog');main.querySelector('#zoom').onclick=()=>d.showModal();d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
}
window.addEventListener('hashchange',render);render();
