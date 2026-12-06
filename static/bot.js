/* Portfolio assistant. Runs entirely in the browser: no server, no API, no keys.
   It only answers from the facts below, which match the portfolio. How it answers, in order:
   1. greetings and thanks; off-topic or inappropriate messages get a polite redirect
   2. project questions, using a structured record per project (problem, what he built, what he learned...)
      "it" and "that one" follow the last project discussed
   3. general topics, scored by phrases and keywords with typo correction; two-part questions get two answers
   4. a keyword search over everything it knows, and finally an honest "I don't know" with a contact hand-off
   Facts live in P (projects) and K (topics). Edit those; the engine below doesn't need to change. */
(function(){
'use strict';
const PHONE='919000320544';
const WA='https://wa.me/'+PHONE+'?text='+encodeURIComponent('Hi Hariswara, I found your portfolio and wanted to reach out.');
const A={wa:['Message him on WhatsApp',WA],form:['Open the contact form','/enquiry','#contact'],work:['See his work','/projects','#work'],mail:['Email him','mailto:avulahariswarareddy@gmail.com'],gh:['GitHub','https://github.com/avulahariswarareddy'],
 py:['Open his Python app','https://my-portfoliogit-s24yeckj6yxcos4ve6ymyf.streamlit.app/'],intern:['See internships','/internships','#internships'],school:['See education','/academics','#school'],trophies:['See the trophies','/academics#trophies'],projects:['See projects','/projects#projects','#projects'],udhaar:['See UdhaarAI','/projects/udhaarai','#udhaarai'],sports:['See athletics','/sports','#sports'],service:['See community work','/volunteering','#service'],skills:['See skills','/academics#skills','#skills'],about:['Read his story','/about','#about'],faq:['All questions','/faq']};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const ul=a=>'<ul>'+a.map(x=>`<li>${x}</li>`).join('')+'</ul>';
const title=p=>p.name.replace(/^the /,'').replace(/^./,c=>c.toUpperCase());

/* ---------- Projects: one structured record each ---------- */
const P={
 pg:{name:'Bhagya Lakshmi PG',alias:['bhagya lakshmi pg','bhagyalakshmi pg','bhagya lakshmi','bhagyalakshmi','pg management app','pg management','management app','pg app','rent app','pg software','family business','family pg','womens hostel','women hostel','hostel','hostels','beds','bed capacity','capacity','550','pg'],
  one:"his family's business: three women's hostels in Hyderabad with a combined capacity of more than 550 beds, where he is the Student Developer and Digital Operations Lead (since February 2025)",
  problem:"Registers and notebooks weren't keeping up with three hostels, and the alternative was paid third-party software that didn't fit how the PG works. What began as improving the business's online presence grew into building the tools it runs on.",
  built:["A custom management app for occupancy, rent collections and outstanding dues. It replaced paid third-party software, and the business uses it every day.","AI that reads handwritten rent slips and tenant registration forms. For rent, a person confirms each entry before it becomes a payment.","A separate portal for residents to sign in, register, and see their dues, receipts and notices","The business website, bhagyalakshmi-pg.com, and the Meta ad campaigns that bring in inquiries"],
  learned:"Software for a real business has to fit how people already work. Staff weren't going to stop writing rent slips, so the app learned to read them. And the more personal the information, the more carefully you decide who sees what.",
  stack:['React','TypeScript','Supabase','Gemini API for reading handwriting','WhatsApp messaging'],
  role:"Student Developer and Digital Operations Lead. He planned, built and deployed the apps for his own family's business, using AI coding assistants for much of the code, and he runs the Meta ad campaigns.",
  status:"The management app is private and login-only, and the business uses it every day, so there is no public link. The 550+ figure is the hostels' combined bed capacity; the app isn't sold to other businesses.",
  beyond:"Beyond the apps, he designed and launched the website and manages the Meta ad campaigns that generate inquiries from prospective residents.",
  acts:[['Read the full story','/projects/pg-management-app'],['Visit bhagyalakshmi-pg.com','https://bhagyalakshmi-pg.com']]},
 portal:{name:'the resident portal',alias:['resident portal','tenant portal','tenant app','resident app','portal for residents','app for tenants','app for residents','tenants app'],
  one:"a separate app he built for residents of Bhagya Lakshmi PG, alongside the management app that staff use",
  problem:"The management app is for staff. Residents needed their own view: what they owe, their receipts, notices from the office, and a simpler way to register than a paper form.",
  built:["Residents sign in with their mobile number and a one-time code sent on WhatsApp","New residents complete their registration on their phone: photo, parents' details, address, emergency contact and ID","They can see dues, payments and receipts, room details and notices, and ask for help","Registrations go to the owner, who reviews and approves them inside the management app"],
  learned:"Because it's a hostel for women, privacy had to be part of the design. The portal runs on its own database and receives only what residents need to see; ID numbers and staff records stay in the management app, and one resident can never see another's details.",
  stack:['React','TypeScript','Supabase (a separate database from the management app)','WhatsApp sign-in codes'],
  role:"He designed and built it, and connected it to the management app so the owner reviews registrations there.",
  status:"It's private to residents, so there's no public link. The portfolio shows a screenshot with sample data.",
  beyond:"Uploaded photos and IDs are encrypted before they're stored, and every request is checked against the signed-in resident.",
  acts:[['Read the full story','/projects/pg-management-app']]},
 site:{name:'the Bhagya Lakshmi PG website',alias:['bhagya lakshmi pg website','pg website','pg site','bhagyalakshmi-pg.com','bhagyalakshmi pg com','paying guest website','meta ads','meta ad','facebook ads','ads'],
  one:"the public website for his family's women's hostels in Kondapur, Madhapur and HITEC City, at bhagyalakshmi-pg.com",
  problem:"Families looking for a safe PG want to understand the rooms, food, facilities and how to get in touch before they call.",
  built:["A page for each of the three hostels, plus facilities, food menu and gallery","An inquiry form that hands the details to WhatsApp, where the PG already replies","Meta ad campaigns, which he manages, to bring in inquiries from prospective residents"],
  learned:"Getting noticed is its own problem. A good website still needs ads, clear information and a quick way to reply, all working together.",
  stack:['Static website','Custom domain','Meta Ads'],
  role:"He designed and launched the website and manages the Meta ad campaigns.",
  status:"Live at bhagyalakshmi-pg.com.",
  beyond:"Behind the website sit the management app and resident portal he built, so the path from an ad to a resident's rent and receipts runs through one system.",
  acts:[['Visit the PG website','https://bhagyalakshmi-pg.com'],['Read more','/projects/bhagya-lakshmi-pg-website']]},
 hitex:{name:'Hitex Health Nest',alias:['hitex health nest','hitex','health nest','clinic website','clinic','polyclinic','health camp','health camps'],
  one:"a local polyclinic in Hyderabad, where in 2026 he worked as a Freelance Digital Outreach and Operations Associate",
  problem:"The clinic was new to being online. It needed to be found, to feel trustworthy, and to make booking easy.",
  built:["Designed and launched its website, where patients book appointments through WhatsApp","An AI-powered virtual receptionist that answers common questions about timings, services and booking. It doesn't diagnose or suggest medicines, and it points anyone describing an emergency to call 108.","Helped establish the clinic's Instagram presence and supported its posts","Supported its community health camps"],
  learned:"A clinic doesn't just need a website. People have to find it, trust it and reach someone, and that pulled him into social media, messaging and outreach.",
  stack:['Next.js','TypeScript','Tailwind','WhatsApp booking','Instagram'],
  role:"Freelance Digital Outreach and Operations Associate: the website, plus the clinic's Instagram presence, digital marketing ideas and support at health camps.",
  status:"Live at hitex-health-nest.vercel.app.",
  beyond:"He became interested in how a website, appointment messages, AI-assisted answers and social media could work together to help a local practice connect with people.",
  acts:[['Visit Hitex Health Nest','https://hitex-health-nest.vercel.app/'],['Read the full story','/projects/hitex-health-nest']]},
 udhaar:{name:'UdhaarAI',alias:['udhaarai','udhaar ai','udhaar','udhar','udaar','credit app','kirana app','credit notebook','credit book','khata app','grocery credit'],
  one:"an AI-powered app he built for The Knowledge Society's Prompt to Product Challenge in July 2026. It reads handwritten credit entries in grocery stores' account notebooks and updates each customer's balance automatically",
  problem:"Many small grocery stores still keep customer credit in handwritten account books, because writing is faster than typing. He wanted to see whether AI could fit into that habit instead of replacing it.",
  built:["Reads handwritten entries from a photo of the notebook page","Unclear entries go to a review screen instead of being saved silently","Keeps each customer's ledger, payments and balance up to date","A working demo with a sample shop"],
  learned:"Where AI helps and where plain code is better. He used AI to read handwriting and wrote the money logic as rules he could test.",
  stack:['Next.js','TypeScript','Supabase','Gemini'],
  role:"He built and pitched it himself for the challenge.",
  status:"It's a working demonstration, not a product in use in stores. The demo is at udhaar-ai-alpha.vercel.app. On the strength of this project, its pitch and a final interview, he was selected for TKS's 2026–2027 cohort.",
  beyond:"The design choice that matters: shopkeepers don't have to change how they work. They keep writing; the software adapts to the paper.",
  acts:[['Try the working demo','https://udhaar-ai-alpha.vercel.app/'],['Read the full story','/projects/udhaarai']]},
 ved:{name:'Vedasri Traders',alias:['vedasri traders','vedasri','vedashri','grocery store','grocery app','family shop','online store','shopping list'],
  one:"an online store he built for his family's grocery shop in Gachibowli, with a customer side and an admin side in one app",
  problem:"Customers nearby are used to ordering from quick-commerce apps. He wanted the family shop to offer that convenience while keeping what a neighbourhood store does well.",
  built:["Customers can photograph a handwritten shopping list and the app fills their cart","A customer shop and an admin back office in one app","Data for each side kept apart in the database"],
  learned:"Two kinds of users in one app taught him how database rules keep data apart, and a security check showed him where he had got it wrong the first time.",
  stack:['Next.js','Supabase','Gemini','Razorpay'],
  role:"He planned, designed, built and deployed it, using AI coding assistants for much of the code.",
  status:"Live on the web at vedasri-traders.vercel.app.",
  beyond:"It is built around how a family grocery shop actually works, rather than copying a big app.",
  acts:[['Read more','/projects/vedasri-traders']]}
};
const FACETS=[
 ['learned',/\b(learn\w*|lesson\w*|taught|teach\w*|takeaway\w*)\b/],
 ['beyond',/\b(marketing|instagram|social|beyond|business side|digital presence|online presence|outreach|privacy|private|secure|security)\b/],
 ['stack',/\b(stack|tech|technolog\w*|built with|made with|framework\w*|tools?|database|backend|frontend)\b/],
 ['link',/\b(links?|url|visit|try|demo|open it|see it|website address|where can i (see|find))\b/],
 ['status',/\b(status|still|in use|live|used|users|scale|how many|launched|deployed|commercial)\b/],
 ['role',/\b(role|his part|contribut\w*|alone|solo|by himself|team|who built|who made|title|position)\b/],
 ['problem',/\b(why|problem|reason|motivat\w*|purpose|need\w*)\b/],
 ['built',/\b(features?|what does it do|how does it work|how it works|what is it|what can it|functionalit\w*)\b/]
];
const FACET_CHIP={built:'What does it do?',learned:'What did he learn from it?',role:'What was his role?',stack:'What is it built with?'};
function projectAnswer(k,facet){
 const p=P[k],N=p.name[0].toUpperCase()+p.name.slice(1);
 let a;
 switch(facet){
  case 'learned':a=`<p><b>What ${esc(p.name)} taught him:</b> ${p.learned}</p>`;break;
  case 'stack':a=`<p>${N} is built with:</p>${ul(p.stack)}<p class="soft">${p.role}</p>`;break;
  case 'problem':a=`<p>${p.problem}</p>`;break;
  case 'built':a=`<p>What's in ${esc(p.name)}:</p>${ul(p.built)}`;break;
  case 'link':case 'status':a=`<p>${p.status}</p>`;break;
  case 'role':a=`<p>${p.role}</p>`;break;
  case 'beyond':a=`<p>${p.beyond}</p>`;break;
  default:a=`<p><b>${N}</b> is ${p.one}.</p>${ul(p.built.slice(0,4))}`;
 }
 const chips=Object.entries(FACET_CHIP).filter(([f])=>f!==facet&&!(f==='built'&&!facet)).map(([,c])=>c).concat('Other projects');
 return {a,acts:p.acts,chips};
}

/* ---------- General topics ---------- */
const K=[
{id:'who',q:['who is he','who is this','tell me about him','about him','about hariswara','who is hariswara','introduce him','introduction','summary','summarise','summarize','in short','quick intro','overview','give me a summary','his background','background'],w:['who','summary','overview','intro','introduce','background'],
 a:`<p>Hariswara Reddy Avula is a high school senior at Resonance Junior College in Hyderabad, graduating in 2027. He learns by building.</p><ul><li><b>Real businesses:</b> the management app, resident portal and website for his family's three women's hostels (550+ beds), and a local clinic's website and outreach</li><li><b>Projects:</b> UdhaarAI, which led to his selection for The Knowledge Society's 2026–2027 cohort</li><li><b>Beyond that:</b> 50+ Robin Hood Army drives, co-founding VibeForge, and internships in robotics, law and Python</li></ul>`,
 chips:['What did he do at Bhagya Lakshmi PG?','What is UdhaarAI?','What internships has he done?','What volunteering has he done?'],acts:['about']},
{id:'admit',q:['why should a university','why should we admit','why admit him','admissions','for admissions','university application','what would he bring','good candidate','why should we accept','college application','what makes him stand out'],w:['admit','admissions','university','college','candidate','accept','applicant'],
 a:`<p>The portfolio is built to let the evidence speak. The main threads:</p><ul><li><b>He builds for real use.</b> His family's hostels run on the management app he built, and he worked on a local clinic's website and outreach.</li><li><b>He explores unfamiliar fields.</b> UdhaarAI and the TKS selection, AquaMind at Raybotics, a law internship, and VibeForge.</li><li><b>He takes part beyond academics.</b> 50+ Robin Hood Army drives, a financial literacy day at a government school, and team sport.</li><li><b>He keeps up academically.</b> 96.8% in Grade 11, with Grade 12 predicted at 98.9%.</li></ul>`,
 chips:['What did he do at Bhagya Lakshmi PG?','What is UdhaarAI?','What volunteering has he done?'],acts:['about','work']},
{id:'projects',q:['what has he built','what did he build','his projects','his work','show me his work','what has he made','apps he made','projects','list projects','other projects','all projects','what projects'],w:['projects','project','built','build','made','work','portfolio'],
 a:()=>`<p>His main work:</p><ul>${Object.values(P).map(p=>`<li><b>${esc(title(p))}</b>: ${p.one}</li>`).join('')}</ul><p>He also led school science fair teams on a Hyderabad Metro model (Grade 9) and a cryptocurrency explainer (Grade 8).</p>`,
 chips:['What did he do at Bhagya Lakshmi PG?','What is UdhaarAI?','Hitex Health Nest'],acts:['work']},
{id:'compare',q:['compare his projects','compare projects','which project is best','biggest project','best project','most important project','main project','flagship'],w:['compare','biggest','best','flagship','important'],
 a:`<p>The work he'd point to first is <b>Bhagya Lakshmi PG</b>: a management app his family's three hostels use every day, AI that reads handwritten records, a separate resident portal, and the website and ads. <b>UdhaarAI</b> is his strongest experiment, and it led to his TKS selection.</p>`,
 chips:['Bhagya Lakshmi PG','UdhaarAI','The resident portal']},
{id:'learnhow',q:['how does he learn','how he learns','learning style','self taught','teach himself','how does he work','his process','how does he build','learn by building'],w:['learn','learning','process','approach','method'],
 a:`<p>Mostly by building:</p><ol><li><b>Start with a real problem</b>, usually one he can see around him.</li><li><b>Find out what he doesn't know</b>, by reading, watching and asking a lot of questions.</li><li><b>Build the smallest version</b> someone can try.</li><li><b>Watch it break, then fix it.</b> Most of what he knows came from this step.</li></ol>`,
 chips:['Does he write the code himself?','What did he do at Bhagya Lakshmi PG?']},
{id:'aicode',q:['does he code himself','does he write code','does he write the code','who wrote the code','does he use ai','use claude','vibe coding','ai coding','is it ai generated','did ai build','can he code'],w:['code','coding','claude','programmer','developer','vibe'],
 a:`<p>He's open about it: he uses AI coding assistants, mostly Claude, to write much of the code. His part is working out what a business actually needs, deciding how the pieces connect, testing with the people who use it, and fixing what breaks. He also learned Python in his PacketPrep internship and built and deployed his own Streamlit app.</p>`,
 chips:['What are his technical skills?','Python internship'],acts:['py']},
{id:'skills',q:['tech stack','what tech','technologies','programming languages','skills','technical skills','tools he uses','what can he do','what tech does he use'],w:['skills','skill','tech','technology','technologies','languages','stack','tools'],
 a:`<p>His technical skills:</p><ul><li>Application development</li><li>Basic Python programming</li><li>Website development and deployment</li><li>Meta Ads campaign management</li></ul><p class="soft">Tools he has used in projects, often with AI coding assistants: React, TypeScript, Next.js, Supabase, the Gemini API, Python with Streamlit, and Arduino. He doesn't claim to be an expert in them.</p>`,
 chips:['Does he write the code himself?','What languages does he speak?'],acts:['skills']},
{id:'interests',q:['technical interests','what interests him','his interests','what is he interested in','what is he curious about','hobbies','what does he enjoy','what excites him'],w:['interest','interests','interested','curious','hobbies','enjoy'],
 a:`<p>He's most interested in how technology connects with everyday problems: AI that fits how people already work (like reading handwritten records), application development, and how websites, messaging and data fit together into one system. Outside tech he has explored robotics, law and community work, and he plays basketball.</p>`,
 chips:['What is UdhaarAI?','What internships has he done?']},
{id:'tks',q:['tks','knowledge society','the knowledge society','prompt to product','accelerator','tks selection','selected for tks','cohort'],w:['tks','knowledge','society','accelerator','cohort','selection','selected'],
 a:`<p>He was selected for <b>The Knowledge Society's 2026–2027 cohort</b>, a 10-month accelerator for teenagers. He entered TKS's Prompt to Product Challenge in July 2026 with UdhaarAI, and was selected on the strength of the project, his pitch, and a final interview.</p>`,
 chips:['What is UdhaarAI?','What else has he built?'],acts:['udhaar']},
{id:'vibe',q:['vibeforge','vibe forge','ai contest','prompting contest','contest he founded','what did he found','co founder','cofounder'],w:['vibeforge','vibe','forge','contest','founded','cofounder','founder','organizer','organiser'],
 a:`<p><b>VibeForge</b> is an ongoing AI prompting contest that helps students turn ideas into apps using AI tools. Hariswara co-founded it in 2026 and is its Lead Organizer: he built the event website and brand, helps organise the contest, and leads the promotion that brings in participant registrations.</p>`,
 chips:['What volunteering has he done?','What is UdhaarAI?'],acts:['service']},
{id:'rha',q:['robin hood','robin hood army','rha','volunteer','volunteering','social work','community service','charity','teaching kids','ngo','food drive','drives','community','what volunteering has he done'],w:['robin','hood','rha','volunteer','volunteering','charity','ngo','drives','community','service'],
 a:`<p>He has volunteered with the <b>Robin Hood Army</b> in Hyderabad since 2025, across more than 50 drives: serving meals to families in need, teaching children who are outside formal schooling, and encouraging their parents to enroll them in school.</p><p>He also co-founded VibeForge, helped run a financial literacy day at a government school, and volunteered on the route of the Hyderabad Monsoon Run.</p>`,
 chips:['What is VibeForge?','The financial literacy day'],acts:['service']},
{id:'finlit',q:['financial literacy','financial literacy day','brownie','brownie stall','government school','mandal parishad','muchintal','money'],w:['financial','literacy','brownie','brownies','stall','muchintal','mandal','parishad'],
 a:`<p>In November 2026 he helped run a financial literacy day at Mandal Parishad High School, Muchintal, a government school. Students learned basic money concepts through talks and a fair of hands-on stalls run by class groups. He ran a homemade brownie stall that sold out, so students got real practice spending and handling money.</p>`,
 chips:['What volunteering has he done?','What is VibeForge?'],acts:['service']},
{id:'runs',q:['running','run','pink power run','monsoon run','hyderabad monsoon run','5k','race','marathon'],w:['running','run','runs','marathon','pink','monsoon','race'],
 a:`<p>He volunteered on traffic and route support at the Hyderabad Monsoon Run (August 2026), and ran the 5K at the Pink Power Run, a breast cancer awareness run, in September 2026.</p>`,
 chips:['What volunteering has he done?'],acts:['service']},
{id:'intern',q:['internships','internship','work experience','experience','has he worked','what internships has he done','jobs'],w:['internships','internship','experience','job','jobs','intern','worked'],
 a:`<p>Three internships:</p><ul><li><b>Raybotics, Hyderabad</b> (Robotics Intern, July 2026): with a team of five, co-built AquaMind, an Arduino-based irrigation system</li><li><b>Midhun Allu &amp; Associates, Hyderabad</b> (Law Intern, May – June 2026): eight weeks of everyday legal agreements, hearings at the Telangana High Court, and a moot court</li><li><b>PacketPrep</b> (Python Intern, June 2025): learned Python and built and deployed a Streamlit app</li></ul>`,
 chips:['Tell me about AquaMind','The law internship','Python internship'],acts:['intern']},
{id:'law',q:['law internship','the law internship','law','lawyer','legal','high court','midhun allu','moot court','court'],w:['law','legal','lawyer','court','moot','midhun','allu','prosecution'],
 a:`<p>He completed an eight-week internship (May – June 2026) at <b>Midhun Allu &amp; Associates</b> in Hyderabad. He studied everyday legal agreements, observed hearings at the Telangana High Court, and argued for the prosecution in a moot court. It was a student internship, not legal practice.</p>`,
 chips:['Tell me about AquaMind','What internships has he done?'],acts:['intern']},
{id:'python',q:['python internship','python','streamlit','packetprep','his python app','bmi calculator','bill splitter','interest calculator'],w:['python','streamlit','packetprep','bmi','splitter','calculator'],
 a:`<p>At <b>PacketPrep</b> in June 2025 he learned Python and independently built and deployed a Streamlit app with a bill splitter, BMI and interest calculators, and maths tools for prime numbers and HCF.</p>`,
 chips:['What internships has he done?','Does he write the code himself?'],acts:['py']},
{id:'aqua',q:['aquamind','robotics','arduino','raybotics','irrigation','plant watering','soil sensor','tell me about aquamind'],w:['aquamind','robotics','arduino','raybotics','irrigation','sensor','pump','robot'],
 a:`<p>At <b>Raybotics</b> in July 2026, he worked in a team of five on <b>AquaMind</b>, an Arduino-based irrigation system. Soil-moisture sensors detect dry soil and switch on a water pump automatically, and it switches off once the soil is wet enough. The team demonstrated it live in class. It was a learning project, not a commercial product.</p>`,
 chips:['The law internship','What internships has he done?'],acts:['intern']},
{id:'school_proj',q:['hyderabad metro','metro model','science fair','cryptocurrency','crypto','school projects','team lead'],w:['metro','crypto','cryptocurrency','bitcoin','science','fair','model'],
 a:`<p>Two school science fair projects, both as Team Lead:</p><ul><li><b>Hyderabad Metro Model</b> (Grade 9, 2023–24): led 12 students over five weeks to build the Metro with elevated tracks, stations and surrounding streets, presented to visiting parents</li><li><b>Cryptocurrency Explained</b> (Grade 8, 2022–23): chart-paper displays on what cryptocurrency is, how Bitcoin began, types of coins, and what to weigh before investing</li></ul>`,
 chips:['What has he built?','Athletics'],acts:['projects']},
{id:'study',q:['what does he study','what is he studying','which grade','which class','which school','which college','current school','is he a student','resonance','education','his education','subjects'],w:['study','studying','grade','school','college','student','resonance','education','subjects','board'],
 a:`<p>He's in Grade 12 at <b>Resonance Junior College, Hyderabad</b> (Telangana State Board, June 2025 – May 2027), studying Mathematics, Physics, Chemistry, English and French. Before that he spent Grades 5 to 10 as a residential student at <b>Bhashyam Blooms School, Maheswaram</b> (June 2019 – May 2025).</p>`,
 chips:['What are his marks?','School recognition'],acts:['school']},
{id:'marks',q:['his marks','marks','good at maths','good at math','maths','math','percentage','how much did he score','grade 11','grade 12','results','academic results','academics','gpa','grades','report card'],w:['marks','percentage','score','scores','results','academic','academics','grades','gpa'],
 a:`<p>At Resonance Junior College:</p><ul><li><b>Grade 11:</b> 96.8%</li><li><b>Grade 12:</b> 98.9% <i>predicted</i>. This is a prediction, not a final result.</li></ul><p>At Bhashyam Blooms School he ranked second in his class in Grade 9 and was consistently among the top five students in Grades 9 and 10.</p>`,
 chips:['School recognition','What languages does he speak?'],acts:['school']},
{id:'trophies',q:['trophies','trophy','school recognition','awards','achievements','class topper','top five','magnets','recognition','what has he won'],w:['trophies','trophy','awards','achievements','topper','magnets','magnet','recognition','prizes'],
 a:`<p>At Bhashyam Blooms he ranked second in his class in Grade 9 and was consistently in the top five in Grades 9 and 10. The physical evidence is on the education page: four school trophies (including Class Second in Grade 9 and a Ramanujan Day maths test) and the fridge magnets the school gave to top-five students.</p><p>His most significant recent recognition is his selection for The Knowledge Society's 2026–2027 cohort.</p>`,
 chips:['What was his TKS selection?','What are his marks?'],acts:['trophies']},
{id:'sports',q:['sports','sport','athletics','basketball','kabaddi','vice captain','captain','ymca','does he play'],w:['sports','sport','athletics','basketball','kabaddi','captain','ymca','team'],
 a:`<p>In 2023–24 he was vice-captain of his school basketball team, which won the YMCA inter-school tournament, and in Grade 9 he led his house team to a kabaddi championship. The school team also took Under-14 silver in basketball at the Gurukul Olympics in December 2023.</p>`,
 chips:['What volunteering has he done?','What are his marks?'],acts:['sports']},
{id:'langs',q:['languages does he speak','what languages','does he speak','speak telugu','speak hindi','speak french','mother tongue','ielts','english test','english proficiency','what languages does he speak'],w:['speak','speaks','spoken','tongue','ielts','french','telugu','hindi','english'],
 a:`<ul><li><b>English:</b> fluent</li><li><b>Hindi:</b> fluent</li><li><b>Telugu:</b> native, spoken</li><li><b>French:</b> basic proficiency</li></ul><p>His overall IELTS score is <b>7.0</b>.</p>`,
 chips:['What are his technical skills?','Certifications']},
{id:'cpr',q:['cpr','first aid','gandhi medical','certification','certifications','certificate','certificates'],w:['cpr','aid','gandhi','certification','certifications','certificate','certificates'],
 a:`<p>He holds a <b>Hands-Only CPR Training</b> certification from Gandhi Medical College's AHA International Training Center (2026). The portfolio also shows his internship, sport and school certificates as supporting evidence.</p>`,
 chips:['What are his technical skills?','What internships has he done?'],acts:['skills']},
{id:'privacy',q:['privacy','data privacy','how is data protected','tenant data','resident data','security','is it secure'],w:['privacy','secure','security','protected','encrypted','encryption'],
 a:`<p>For the resident portal, privacy was part of the design: it runs on its own database and receives only what residents need to see. ID numbers and staff records stay in the management app, one resident can never see another's details, and uploaded photos and IDs are encrypted. The screenshots on this site use blurred figures or sample data.</p>`,
 chips:['The resident portal','Bhagya Lakshmi PG']},
{id:'ocr',q:['ocr','handwriting','handwritten','read handwriting','reading paper','handwritten records','how does the ai work'],w:['ocr','handwriting','handwritten','paper','scan','scanning'],
 a:`<p>Reading handwriting is a thread through his work: the Bhagya Lakshmi PG app reads handwritten rent slips and registration forms, and UdhaarAI reads grocery-store credit notebooks. In both, AI suggests and a person checks anything uncertain before it's saved.</p>`,
 chips:['Bhagya Lakshmi PG','UdhaarAI']},
{id:'name',q:['his name','full name','how do you spell','surname','last name','first name','harishwar','hariswar','avula','how to pronounce'],w:['name','spell','surname','harishwar','hariswar'],
 a:`<p>His name is <b>Hariswara Reddy Avula</b>. Some older school certificates spell it Harishwar or Hariswar; it's the same person.</p>`},
{id:'where',q:['where does he live','where is he from','where is he based','which city','location','hometown'],w:['where','live','city','location','based','hyderabad','india'],
 a:`<p>Hyderabad, India.</p>`,chips:['What does he study?']},
{id:'contact',q:['contact','how do i reach','reach him','get in touch','email','phone number','whatsapp','message him','github','instagram','how do i contact him'],w:['contact','reach','email','mail','phone','number','whatsapp','github','instagram','socials'],
 a:`<p>Email is best for anything formal. The contact form on the site opens WhatsApp with your message ready, and his GitHub is linked below.</p>`,
 acts:['mail','form','gh']},
{id:'site',q:['who made this site','who built this site','who made this website','how was this site made','this website','this site','this portfolio','who made you','what are you','who are you'],w:['site','website','portfolio','chatbot','bot','assistant'],
 a:`<p>Hariswara designed this portfolio and built it with the help of AI tools. I'm a small assistant that runs in your browser and only knows what's in the portfolio, so I won't guess beyond it.</p>`,
 chips:['Give me a summary','What has he built?']},
{id:'resume',q:['resume','cv','download','his pdf','biodata'],w:['resume','cv','pdf','biodata'],
 a:`<p>There's no download on the site. The portfolio covers the same ground in more depth. To request his resume, email him.</p>`,acts:['mail']},
{id:'help',q:['what can you do','what can i ask','help','options','menu','what do you know','topics'],w:['help','options','menu','topics'],
 a:`<p>Ask me about his background, his work at Bhagya Lakshmi PG and Hitex Health Nest, UdhaarAI and his TKS selection, VibeForge, his volunteering, his internships, his education, or how to reach him.</p>`,
 chips:['Give me a summary','What is UdhaarAI?','What is VibeForge?','What internships has he done?']}
];

/* ---------- greetings, and a polite redirect for anything off-topic ---------- */
const SMALL=[
 [/^(hi+|hey+|hello+|hlo|helo|hii+|yo|hola|namaste|namaskaram|namaskar|vanakkam|good (morning|afternoon|evening))\b[\s!.]*(there|sir|madam|bot)?[\s!.]*$/i,()=>`<p>${greet()}! I can tell you about Hariswara's work, projects, internships, volunteering and education, or how to reach him.</p>`,['Give me a summary','What has he built?','What is UdhaarAI?']],
 [/\b(how are you|how r u|how are u|hows it going)\b/i,()=>`<p>Doing well, thanks. What would you like to know about Hariswara?</p>`],
 [/^(thanks|thank you|thx|ty|thank u|dhanyavad\w*|shukriya)\b/i,()=>`<p>You're welcome. If you'd like to reach him directly, email is best.</p>`,null,['mail']],
 [/^(bye|goodbye|see you|good night)\b/i,()=>`<p>Thanks for reading his portfolio.</p>`],
 [/^(ok+|okay|k|cool|nice|great|awesome|wow|good|got it|noted|interesting|hmm+)[\s!.]*$/i,()=>`<p>Would you like a short summary, or details on a particular project?</p>`,['Give me a summary','What has he built?']]
];
/* Personal, off-topic, rude or inappropriate questions all get the same calm redirect. */
const OFF=/\b(fuck\w*|shit\w*|bitch\w*|bastard|asshole|wtf|stfu|madarchod|bhenchod|behenchod|chutiy\w*|gandu|stupid|dumb|idiot|loser|useless|trash|roast|joke|funny|girl ?friend|boy ?friend|crush|dating|married|single|handsome|cute|ugly|rich|net ?worth|salary|income|caste|religion|politic\w*|vote|gay|lesbian|home address|height|weight|how old|birthday|date of birth|homework|assignment|cheat|hacking|hacker|cricket|movie|song|weather|recipe|flip a coin|roll a die|sat score|sat)\b/i;
const OFF_A=`<p>I can only help with questions about Hariswara's work, studies and activities. Try asking about his projects, internships, volunteering or education.</p>`;
function greet(){const h=new Date().getHours();return h<5?'Hello':h<12?'Good morning':h<17?'Good afternoon':'Good evening'}
/* ---------- text utilities ---------- */
const SUBS={u:'you',ur:'your',r:'are',abt:'about',wat:'what',wht:'what',hw:'how',whr:'where',plz:'please',pls:'please',hes:'he is',whos:'who is',wats:'what is',whats:'what is',im:'i am',dont:'do not',doesnt:'does not',ph:'phone',mob:'mobile',insta:'instagram',hari:'hariswara',harish:'hariswara',pgs:'pg',webiste:'website',wesite:'website',projcts:'projects',intrnship:'internship',acheivements:'achievements',achievments:'achievements',acadmics:'academics',trophys:'trophies',volunteerd:'volunteered',whatsap:'whatsapp',watsapp:'whatsapp',univ:'university',uni:'university',tropy:'trophy',trophie:'trophy',lern:'learn',lernt:'learned',lerned:'learned',olympaid:'olympiad',projet:'project',projcet:'project',intership:'internship',volenteer:'volunteer',voluntering:'volunteering',achivements:'achievements'};
function norm(s){return s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9%.+\-*/ ]/g,' ').replace(/\s+/g,' ').trim().split(' ').map(t=>SUBS[t]??t).join(' ')}
const stem=t=>t.length>4&&t.endsWith('ies')?t.slice(0,-3)+'y':t.length>4&&t.endsWith('ing')?t.slice(0,-3):t.length>3&&t.endsWith('s')&&!t.endsWith('ss')?t.slice(0,-1):t;
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const m=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
const STOP=new Set('the a an is are was were of to in on at for and or but he him his does do did can could would should will what which who how where when why tell me about you your i my it this that there any some please show give know has have had with from by be been as its they them their than then so if just really very much more also get got'.split(' '));
K.forEach(k=>{k.qn=k.q.map(norm);k.wn=k.w.map(w=>stem(norm(w)))});
Object.values(P).forEach(p=>{p.an=p.alias.map(norm).sort((a,b)=>b.length-a.length)});

/* vocabulary for typo correction: every keyword, phrase word and project alias */
const VOCAB=new Set();
K.forEach(k=>{k.w.forEach(w=>VOCAB.add(norm(w)));k.qn.forEach(q=>q.split(' ').forEach(t=>t.length>3&&VOCAB.add(t)))});
Object.values(P).forEach(p=>p.an.forEach(a=>a.split(' ').forEach(t=>t.length>3&&VOCAB.add(t))));
const VL=[...VOCAB];
function fix(n){return n.split(' ').map(t=>{if(t.length<4||VOCAB.has(t)||STOP.has(t)||/\d/.test(t))return t;let best=t,bd=9;for(const v of VL){if(Math.abs(v.length-t.length)>2||(v[0]!==t[0]&&t.length<7))continue;const d=lev(t,v);if(d<bd){bd=d;best=v}}return (bd===1&&t.length>=6)||(bd===2&&t.length>=8)?best:t}).join(' ')}

/* BM25-style fallback index over every answer */
const plain=s=>typeof s==='function'?'':s.replace(/<[^>]+>/g,' ');
const toksOf=s=>norm(s).split(' ').map(stem).filter(t=>t&&t.length>2&&!STOP.has(t));
const DOCS=K.map(k=>({k,t:toksOf(plain(k.a)+' '+k.q.join(' ')+' '+k.w.join(' ')+' '+k.w.join(' '))}));
const DF={};DOCS.forEach(d=>new Set(d.t).forEach(t=>{DF[t]=(DF[t]||0)+1}));
const AVG=DOCS.reduce((s,d)=>s+d.t.length,0)/DOCS.length;
function bm25(qt){let best=null,bs=0,bh=0;for(const d of DOCS){let s=0,h=0;for(const t of new Set(qt)){const f=d.t.filter(x=>x===t).length;if(!f)continue;h++;const idf=Math.log(1+(DOCS.length-DF[t]+.5)/(DF[t]+.5));s+=idf*(f*2.2)/(f+1.2*(.25+.75*d.t.length/AVG))}if(s>bs){bs=s;best=d.k;bh=h}}return [best,bs,bh]}

function score(k,n,toks){
 let s=0;const pad=' '+n+' ';
 for(const p of k.qn){if(p&&pad.includes(' '+p+' '))s+=3+p.split(' ').length*.6}
 for(const w of k.wn){
  if(toks.includes(w)){s+=1.6;continue}
  if(w.length>=6)for(const t of toks){if(t.length>=6){const d=lev(t,w);if(d===1||(d===2&&w.length>=8)){s+=1.1;break}}}
 }
 return s;
}
function topics(n){const toks=n.split(' ').map(stem).filter(t=>t&&!STOP.has(t));return K.map(k=>[k,score(k,n,toks)]).sort((a,b)=>b[1]-a[1])}
function findProjects(n){const pad=' '+n+' ',hit=[];for(const [id,p] of Object.entries(P)){for(const a of p.an){const i=pad.indexOf(' '+a+' ');if(i>=0){hit.push([id,i]);break}}}return hit.sort((a,b)=>a[1]-b[1]).map(h=>h[0])}
function facetOf(n){for(const [f,re] of FACETS)if(re.test(n))return f;return null}

/* ---------- conversation memory ---------- */
let ctx={project:null,facet:null,topic:null};
const pack=k=>{ctx.topic=k.id;ctx.project=null;return {a:typeof k.a==='function'?k.a():k.a,chips:k.chips,acts:k.acts}};
const NEXT={who:'projects',projects:'compare',admit:'learnhow',learnhow:'aicode',aicode:'skills',marks:'trophies',trophies:'sports',study:'marks',rha:'vibe',vibe:'finlit',finlit:'runs',intern:'aqua',aqua:'law',law:'python',tks:'projects',langs:'cpr'};
const FACET_ORDER=['built','problem','learned','role','stack','beyond','status'];
const SPECIFIC=['compare','ocr','privacy'];
function answer(raw){
 const text=raw.trim();if(!text)return null;
 let n=norm(text);
 const lite=text.toLowerCase().replace(/[’']/g,'');
 for(const [re,fn,chips,acts] of SMALL)if(re.test(text))return {a:fn(),chips:chips||undefined,acts};
 if(OFF.test(lite)){ctx.project=null;return {a:OFF_A,chips:['Give me a summary','What has he built?','What volunteering has he done?']}}
 n=fix(n);

 // "more", "go on", "yes": continue whatever we were talking about
 if(/^(more|tell me more|and|what else|go on|continue|elaborate|details|explain|ok and|then|next|yes|yeah|yep|sure|please)$/.test(n)){
  if(ctx.project){const i=FACET_ORDER.indexOf(ctx.facet);const f=FACET_ORDER[(i+1)%FACET_ORDER.length];ctx.facet=f;return projectAnswer(ctx.project,f)}
  if(ctx.topic&&NEXT[ctx.topic])return pack(K.find(k=>k.id===NEXT[ctx.topic]));
 }
 if(/^other projects?$/.test(n))return pack(K.find(k=>k.id==='projects'));

 const projs=findProjects(n);
 const facet=facetOf(n);
 const pronoun=/\b(it|its|this|that|this one|that one|them|they|their|the app|the site|the project|the website|the clinic|the store|there)\b/.test(n);
 const tps=topics(n),topScore=tps[0][1],topId=tps[0][0].id;

 // comparisons between named projects
 if(projs.length>=2&&/\b(compare|comparison|difference|differ|vs|versus|better|between)\b/.test(n)){
  ctx.project=null;
  return {a:projs.map(id=>{const p=P[id];return `<p><b>${esc(title(p))}</b>: ${p.one}. Built with ${p.stack.slice(0,3).join(', ')}. <i>What it taught him:</i> ${p.learned.split('. ')[0]}.</p>`}).join(''),chips:projs.map(id=>title(P[id]))};
 }
 // one named project, unless the question is really about a cross-project topic ("how is OCR used across projects")
 if(projs.length===1&&!(topScore>=6&&SPECIFIC.includes(topId)&&!facet)){
  ctx.project=projs[0];ctx.facet=facet;ctx.topic=null;return projectAnswer(projs[0],facet);
 }
 if(projs.length>=2){ctx.project=projs[0];ctx.facet=facet;return {a:projs.map(id=>projectAnswer(id,facet||'overview').a.replace(/^<p>/,`<p><b>${esc(title(P[id]))}:</b> `)).join('<hr>'),chips:['Compare his projects']}}
 // "what did it teach him?" right after talking about a project
 if(ctx.project&&facet&&(pronoun||(n.split(' ').length<=6&&topScore<5))){ctx.facet=facet;return projectAnswer(ctx.project,facet)}

 // two-part questions: "his marks and his projects"
 const parts=n.split(/\s(?:and also|and|also|plus|as well as)\s|\s*[,;]\s*/).filter(x=>x&&x.trim());
 if(parts.length>=2&&parts.length<=3){
  const picks=[];
  for(const part of parts){const t=topics(part)[0];if(t[1]>=3&&!picks.find(p=>p.id===t[0].id))picks.push(t[0])}
  if(picks.length>=2){ctx.project=null;ctx.topic=picks[picks.length-1].id;return {a:picks.map(k=>typeof k.a==='function'?k.a():k.a).join('<hr>'),chips:picks[picks.length-1].chips,acts:[...new Set(picks.flatMap(k=>k.acts||[]))].slice(0,2)}}
 }

 const toks=n.split(' ').map(stem).filter(t=>t&&!STOP.has(t));
 if(topScore>=1.5||(toks.length<=2&&topScore>=1.1))return pack(tps[0][0]);
 if(!toks.length)return {a:`<p>Try something like "what is UdhaarAI?" or "what did he do at Bhagya Lakshmi PG?"</p>`,chips:['What has he built?','How do I contact him?']};
 const [rb,rs,rh]=bm25(toks);
 if(rb&&rs>=2.2&&(rh>=2||toks.length<=2)){const p=pack(rb);p.a=`<p class="soft">Closest thing I know about that:</p>`+p.a;return p}
 const ask=['Ask him on WhatsApp','https://wa.me/'+PHONE+'?text='+encodeURIComponent('Hi Hariswara, I have a question from your portfolio: '+text.slice(0,300))];
 return {a:`<p>That isn't covered in his portfolio, and I'd rather not guess.</p><p>You can ask him directly by email, or on WhatsApp with your question ready.</p>`,chips:['Give me a summary','What has he built?','How do I contact him?'],acts:['mail',ask]};
}

/* ---------- UI ---------- */
window.__askBot=answer;
const $=s=>document.querySelector(s);
const fab=$('#chatFab'),box=$('#chat'),log=$('#chatLog'),chips=$('#chatChips'),form=$('#chatForm'),inp=$('#chatInput');
if(!fab||!box)return;
const START=['Give me a summary','What did he do at Bhagya Lakshmi PG?','What is UdhaarAI?','What was his TKS selection?','What volunteering has he done?','What internships has he done?','How do I contact him?'];
const KEY='hr-chat-v3',reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let hist=[],opened=false;
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify({hist:hist.slice(-40),ctx}))}catch(e){}};
function actLink(key){
 const [l,h,sc]=Array.isArray(key)?key:A[key]||[];if(!l)return null;
 const a=document.createElement('a');a.textContent=l;a.href=h;
 if(sc&&document.getElementById(sc.slice(1)))a.dataset.scroll=sc;
 if(/^(https?:|mailto:)/.test(h)){a.target='_blank';a.rel='noopener'}else a.addEventListener('click',()=>{if(innerWidth<=560)toggle(false)});
 return a;
}
function add(html,who,acts,keep=true){
 const m=document.createElement('div');m.className='msg '+who;m.innerHTML=html;
 if(acts&&acts.length){const d=document.createElement('div');d.className='acts';acts.map(actLink).filter(Boolean).forEach(a=>d.appendChild(a));m.appendChild(d)}
 m.querySelectorAll('a[href^="http"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
 log.appendChild(m);log.scrollTop=log.scrollHeight;
 if(keep){hist.push({who,html,acts:acts||null});save()}
 return m;
}
function setChips(list){chips.innerHTML='';(list||START).slice(0,5).forEach(t=>{const b=document.createElement('button');b.type='button';b.className='qchip';b.textContent=t;b.onclick=()=>ask(t);chips.appendChild(b)})}
function ask(q){
 add(esc(q),'me');
 const r=answer(q);if(!r)return;
 const t=document.createElement('div');t.className='msg bot typing';t.setAttribute('aria-hidden','true');t.innerHTML='<i></i><i></i><i></i>';log.appendChild(t);log.scrollTop=log.scrollHeight;
 const delay=reduce?120:Math.min(900,300+r.a.length*.9);
 setTimeout(()=>{t.remove();add(r.a,'bot',r.acts);setChips(r.chips||START);save()},delay);
}
function intro(){add(`<p>${greet()}! I answer questions about Hariswara using only what's in his portfolio: his work for real businesses, projects, internships, volunteering and education.</p>`,'bot');setChips()}
function restore(){
 try{const s=JSON.parse(sessionStorage.getItem(KEY)||'null');if(s&&s.hist&&s.hist.length){hist=s.hist;ctx=Object.assign(ctx,s.ctx||{});hist.forEach(m=>add(m.html,m.who,m.acts,false));setChips();return true}}catch(e){}
 return false;
}
function toggle(o){
 box.classList.toggle('open',o);fab.classList.toggle('hide',o);fab.setAttribute('aria-expanded',String(o));document.dispatchEvent(new CustomEvent('chat:toggle',{detail:o}));
 if(o){if(!opened){opened=true;if(!restore())intro()}setTimeout(()=>inp.focus({preventScroll:true}),200)}
 else fab.focus({preventScroll:true});
}
fab.addEventListener('click',()=>toggle(true));
$('#chatX').addEventListener('click',()=>toggle(false));
$('#chatNew')?.addEventListener('click',()=>{hist=[];ctx={project:null,facet:null,topic:null};try{sessionStorage.removeItem(KEY)}catch(e){}log.innerHTML='';intro();inp.focus({preventScroll:true})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open'))toggle(false)});
form.addEventListener('submit',e=>{e.preventDefault();const q=inp.value;inp.value='';if(q.trim())ask(q)});
})();
