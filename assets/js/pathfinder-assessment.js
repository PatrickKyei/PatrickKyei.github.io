(function () {
  "use strict";

  var root = document.querySelector("[data-pathfinder-assessment]");
  if (!root) return;

  var storageKey = "pathfinder-assessment-progress-v1";
  var resultKey = "pathfinder-assessment-result-v1";
  var questionEl = root.querySelector("[data-assessment-question]");
  var resultEl = root.querySelector("[data-assessment-result]");
  var sectionEl = root.querySelector("[data-assessment-section]");
  var countEl = root.querySelector("[data-assessment-count]");
  var barEl = root.querySelector("[data-assessment-bar]");
  var backBtn = root.querySelector("[data-assessment-back]");
  var nextBtn = root.querySelector("[data-assessment-next]");
  var exitBtn = root.querySelector("[data-assessment-exit]");
  var topEl = root.querySelector(".pathfinder-assessment-app__top");
  var shellEl = root.querySelector(".pathfinder-assessment-app__shell");
  var progressEl = root.querySelector(".pathfinder-assessment-app__progress");
  var current = 0;
  var answers = {};
  var rankOrder = [];
  var result = null;

  var questions = [
    { id:"motivations", section:"Motivation", field:"motivationsTop3", type:"rank3", prompt:"What is pulling you towards a career in technology?", help:"Pick the ones that matter, then rank your top three.", options:[
      ["income","Higher income"],["remote","Remote work"],["growth","Career growth"],["security","Job security"],["entrepreneurship","Entrepreneurship"],["interest","Interest in technology"],["flexibility","Flexible work"],["international","International opportunities"],["future_proof","Future-proof skills"]
    ]},
    { id:"situation", section:"Background", field:"situation", type:"single", prompt:"What best describes your current situation?", options:[
      ["secondary_student","Secondary school student"],["university_student","University student"],["graduate","Graduate"],["teacher","Teacher"],["civil_servant","Civil servant"],["healthcare_professional","Healthcare professional"],["business_owner","Business owner"],["accountant","Accountant"],["banker","Banker"],["engineer","Engineer"],["sales_professional","Sales professional"],["marketing_professional","Marketing professional"],["freelancer","Freelancer"],["unemployed","Unemployed"],["other","Other"]
    ]},
    { id:"education", section:"Background", field:"education", type:"single", prompt:"What is your highest level of education?", options:[["secondary","Secondary"],["diploma","Diploma"],["degree","Degree"],["postgraduate","Postgraduate"]] },
    { id:"yearsExperience", section:"Background", field:"yearsExperience", type:"single", prompt:"How many years of work experience do you have?", options:[["none","None"],["under_2","Under 2 years"],["2_5","2 to 5 years"],["5_10","5 to 10 years"],["over_10","Over 10 years"]] },
    { id:"weeklyHours", section:"Learning capacity", field:"weeklyHours", type:"single", prompt:"How many hours a week can you realistically give to learning?", options:[["2-5","2 to 5 hours"],["5-10","5 to 10 hours"],["10-20","10 to 20 hours"],["20+","20 or more hours"]] },
    { id:"learningStyle", section:"Learning capacity", field:"learningStyle", type:"multi", prompt:"How do you learn best?", help:"Pick all that apply.", options:[["videos","Videos"],["reading","Reading"],["projects","Projects"],["coaching","Coaching"],["community","Community learning"]] },
    { id:"pace", section:"Learning capacity", field:"pace", type:"single", prompt:"What pace suits you?", options:[["fast","Fast"],["moderate","Moderate"],["flexible","Flexible"]] },
    { id:"computerSkill", section:"Technical readiness", field:"computerSkill", type:"slider", prompt:"How would you rate your computer skills?", help:"1 means beginner, 10 means very confident.", min:1, max:10 },
    { id:"toolsUsed", section:"Technical readiness", field:"toolsUsed", type:"multi", prompt:"Which of these tools have you used before?", help:"Pick all that apply.", options:[["Excel","Excel"],["SQL","SQL"],["Power BI","Power BI"],["Tableau","Tableau"],["Python","Python"],["VS Code","VS Code"],["GitHub","GitHub"],["Command line","Command line / Terminal"],["ChatGPT","ChatGPT"],["Figma","Figma"],["Canva","Canva"],["Google Analytics","Google Analytics"],["WordPress","WordPress"],["Jira","Jira / Trello"],["Notion","Notion"],["Make/Zapier","Make / Zapier"],["Google Workspace","Google Workspace"],["Microsoft 365","Microsoft 365"],["none","None of these"]] },
    { id:"hasLaptop", section:"Technical readiness", field:"hasLaptop", type:"boolean", prompt:"Do you own a laptop?" },
    { id:"internet", section:"Technical readiness", field:"internet", type:"single", prompt:"How reliable is your internet?", options:[["poor","Poor"],["fair","Fair"],["good","Good"],["excellent","Excellent"]] },
    { id:"excitingActivities", section:"Thinking style", field:"excitingActivities", type:"multi", prompt:"Which kinds of work genuinely excite you?", help:"Pick all that apply.", options:[["solving","Solving problems"],["building","Building products"],["analysing","Analysing information"],["teaching","Teaching others"],["designing","Designing experiences"],["organising","Organising projects"],["selling","Selling solutions"],["researching","Researching ideas"]] },
    { id:"bestStatement", section:"Thinking style", field:"bestStatement", type:"single", prompt:"Which one of these fits you best?", help:"Choose the single statement that feels most like you.", options:[["solving","I like to solve problems"],["building","I like to build products"],["analysing","I like to analyse information"],["teaching","I like to teach others"],["designing","I like to design experiences"],["organising","I like to organise projects"],["selling","I like to sell solutions"],["researching","I like to research ideas"]] },
    { id:"rolePreference", section:"Role preference", field:"rolePreference", type:"single", prompt:"What kind of role appeals to you?", help:"Many people succeed in technology without writing code.", options:[["technical","Technical — I want to build and code"],["non_technical","Non-technical — I want to work around technology, not in code"],["hybrid","Hybrid — a mix of both"]] },
    { id:"industries", section:"Direction", field:"industries", type:"multi", prompt:"Which industries interest you?", help:"Pick any that appeal.", options:[["fintech","Fintech / banking"],["health","Health"],["logistics","Logistics / supply chain"],["education","Education"],["agriculture","Agriculture"],["ecommerce","E-commerce / retail"],["government","Government / public sector"],["media","Media / entertainment"],["other","Not sure yet / something else"]] }
  ];

  var careers = {
    software_developer:{name:"Software Developer",specialization:"Back-end Developer",category:"Technical",oneLiner:"Build the applications and systems people use every day.",why:"You combine building, problem-solving and a preference for technical work. This role rewards patience, structured thinking and learning by doing.",have:["self management","client handling","communication"],build:["programming","problem decomposition","version control","one core language"],time:"About 8 to 12 months",week:"Pick one language and build a tiny working program this week.",roadmap:["Foundations","Build for real","Get visible and apply"],curriculum:["Programming foundations","Choose your specialisation & language","Version control & developer tools","Build the core of your stack","Databases & working with data","Testing, debugging & clean code","Deploy & ship","Back-end deep dive","Capstone — a portfolio project"],ai:"AI coding assistants can write, explain and debug code beside you. You still need to understand what they produce.",branding:"Aspiring Software Developer · Building projects in [language] · Sharing what I learn",bio:"I'm building toward a career as a Software Developer. I'm learning [language] and putting it into practice through [project]."},
    data_analyst:{name:"Data Analyst",specialization:"Business Intelligence Analyst",category:"Technical",oneLiner:"Turn raw business data into clear answers and dashboards.",why:"You enjoy analysing information, organising details and explaining what the data means. This role suits careful thinkers who can turn numbers into decisions.",have:["Excel","communication","self management"],build:["SQL","data cleaning","Power BI / Tableau","statistics"],time:"About 6 to 10 months",week:"Open one dataset and answer three questions with a simple dashboard.",roadmap:["Data foundations","Analysis practice","Portfolio and applications"],curriculum:["Data thinking","Excel & spreadsheets","SQL","Data cleaning","Statistics","Dashboard design","Capstone analysis"],ai:"Use AI to explain analysis steps and generate test questions, but verify every result against the source data.",branding:"Aspiring Data Analyst · Learning SQL and dashboards · Sharing analysis",bio:"I'm building toward Data Analysis. I use [tool] to turn data into clear decisions and share what I learn."},
    cybersecurity_analyst:{name:"Cybersecurity Analyst",specialization:"Security Operations Analyst",category:"Technical",oneLiner:"Protect systems and data from attack and misuse.",why:"You enjoy solving problems, researching risks and thinking carefully about failure. Cybersecurity rewards patience and a defensive mindset.",have:["self management","problem solving"],build:["networking","Linux","security tools","incident investigation"],time:"About 9 to 14 months",week:"Set up a small home lab and document one basic security scan.",roadmap:["Security foundations","Home lab","Incident investigation"],curriculum:["Security principles","Networking","Linux","Threats & vulnerabilities","Security tools","Incident response","Capstone investigation"],ai:"Use AI to explain attack patterns and create study scenarios, but never rely on it for live security decisions.",branding:"Aspiring Cybersecurity Analyst · Learning security labs · Sharing investigations",bio:"I'm building toward Cybersecurity. I learn by documenting labs, investigations and practical security concepts."},
    ux_designer:{name:"UX / UI Designer",specialization:"Product Designer",category:"Creative",oneLiner:"Design digital experiences that are clear, useful and human.",why:"You enjoy designing experiences, building products and thinking about how people use technology. This role sits between empathy, research and visual craft.",have:["communication","client handling"],build:["user research","wireframing","Figma","prototyping","usability testing"],time:"About 5 to 9 months",week:"Redesign one confusing screen and explain the user problem you solved.",roadmap:["UX foundations","Portfolio case study","Apply and refine"],curriculum:["User research","Information architecture","Wireframes","Visual design","Prototyping","Usability testing","Portfolio case study"],ai:"Use AI for research synthesis and copy exploration, but keep user interviews and judgment human.",branding:"Aspiring UX Designer · Learning Figma and user research · Sharing case studies",bio:"I'm building toward UX/UI Design. I learn by researching users, designing interfaces and documenting why decisions work."},
    digital_marketer:{name:"Digital Marketer",specialization:"Growth Marketer",category:"Creative",oneLiner:"Use content, campaigns and analytics to reach the right people.",why:"You enjoy selling solutions, teaching others and testing ideas in public. Digital marketing rewards clear communication and fast learning.",have:["communication","content creation"],build:["content strategy","SEO","analytics","campaigns","conversion"],time:"About 4 to 8 months",week:"Publish one useful post and track what people respond to.",roadmap:["Marketing foundations","Build a campaign","Show results"],curriculum:["Audience research","Content strategy","SEO","Email","Paid campaigns","Analytics","Conversion","Portfolio campaign"],ai:"Use AI for idea expansion and drafts, but keep your audience insight and final voice human.",branding:"Aspiring Digital Marketer · Learning campaigns and content · Sharing results",bio:"I'm building toward Digital Marketing. I learn by creating campaigns, measuring results and sharing honest lessons."},
    product_manager:{name:"Product Manager",specialization:"Technical Product Manager",category:"Hybrid",oneLiner:"Connect customer needs, business goals and delivery teams.",why:"You organise projects, solve problems and communicate across people. Product management suits someone who can turn ambiguity into a clear plan.",have:["communication","client handling","self management"],build:["product discovery","prioritisation","roadmapping","user research","delivery"],time:"About 6 to 10 months",week:"Choose one everyday product and write a short problem statement, user story and roadmap.",roadmap:["Product foundations","Discovery practice","Portfolio case study"],curriculum:["Product thinking","User research","Prioritisation","Roadmapping","Metrics","Delivery","Stakeholders","Capstone case study"],ai:"Use AI for synthesis and first drafts, but product decisions still need user evidence and human judgment.",branding:"Aspiring Product Manager · Learning discovery and roadmaps · Sharing product cases",bio:"I'm building toward Product Management. I learn by breaking down user problems, prioritising solutions and documenting decisions."},
    business_analyst:{name:"Business Analyst",specialization:"Business Systems Analyst",category:"Hybrid",oneLiner:"Translate business problems into clear requirements and solutions.",why:"You analyse information, organise details and communicate between people. This role is a strong bridge between business and technology.",have:["communication","Excel","client handling"],build:["requirements","process mapping","SQL","stakeholder interviews","documentation"],time:"About 6 to 10 months",week:"Map one process at work or in your daily life and list the gaps.",roadmap:["Analysis foundations","Process mapping","Portfolio case study"],curriculum:["Business analysis","Requirements","Process mapping","SQL","Data analysis","Stakeholders","Documentation","Capstone case study"],ai:"Use AI for drafting requirements and summarising interviews, then verify every detail with the stakeholders.",branding:"Aspiring Business Analyst · Learning requirements and process mapping · Sharing cases",bio:"I'm building toward Business Analysis. I learn by mapping processes, asking better questions and documenting solutions."},
    it_support:{name:"IT Support Specialist",specialization:"Technical Support Specialist",category:"Technical",oneLiner:"Solve everyday technology problems and keep people productive.",why:"You enjoy solving problems, teaching others and working with people. IT support is a practical route into technology with strong foundational learning.",have:["communication","self management"],build:["Windows / Linux","networking","ticketing","troubleshooting","security basics"],time:"About 4 to 7 months",week:"Document one troubleshooting process from symptom to solution.",roadmap:["IT foundations","Support practice","Certification and applications"],curriculum:["Computer basics","Operating systems","Networking","Security","Ticketing","Troubleshooting","Customer support","Capstone lab"],ai:"Use AI to explain errors and build troubleshooting checklists, but test every solution in a safe environment.",branding:"Aspiring IT Support Specialist · Learning troubleshooting and networking · Sharing labs",bio:"I'm building toward IT Support. I learn by troubleshooting real problems, documenting solutions and helping people."},
    project_manager:{name:"Project Manager",specialization:"Technology Project Manager",category:"Hybrid",oneLiner:"Plan work, coordinate people and keep technology projects moving.",why:"You organise projects, communicate clearly and enjoy keeping people aligned. This role suits someone who can balance detail, deadlines and relationships.",have:["communication","self management","client handling"],build:["project planning","risk","Agile","Jira","stakeholder management"],time:"About 5 to 8 months",week:"Create a simple project plan for one real goal with milestones and risks.",roadmap:["Project foundations","Agile practice","Portfolio plan"],curriculum:["Project planning","Agile","Risk","Stakeholders","Jira","Budget","Communication","Capstone plan"],ai:"Use AI for draft plans and risk lists, but confirm assumptions with real stakeholders.",branding:"Aspiring Project Manager · Learning Agile and delivery · Sharing plans",bio:"I'm building toward Project Management. I learn by planning real work, tracking risks and documenting delivery."},
    ai_automation:{name:"AI Automation Specialist",specialization:"No-code Automation Specialist",category:"Hybrid",oneLiner:"Use AI and automation to remove repetitive work from real processes.",why:"You enjoy building, organising and solving problems. This role rewards curiosity about workflows and the ability to connect tools.",have:["communication","ChatGPT","self management"],build:["automation","API basics","prompting","workflow design","testing"],time:"About 4 to 8 months",week:"Automate one repetitive task and document the before-and-after.",roadmap:["Automation foundations","Build workflows","Show the result"],curriculum:["AI fundamentals","Prompting","Workflow design","No-code tools","API basics","Testing","Documentation","Capstone automation"],ai:"AI is the core of this role. Use it to design, explain and improve workflows, while testing every output.",branding:"Aspiring AI Automation Specialist · Learning workflows and AI · Sharing automations",bio:"I'm building toward AI Automation. I learn by connecting tools, removing repetitive work and documenting the results."}
  };

  var resourceMap={
    software_developer:[["freeCodeCamp","https://www.freecodecamp.org/learn"],["CS50 Harvard","https://cs50.harvard.edu/x/"],["GitHub basics","https://docs.github.com/get-started"],["Python for Everybody","https://www.py4e.com/"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"],["RemoteOK","https://remoteok.com/"]],
    data_analyst:[["SQLBolt","https://sqlbolt.com/"],["Excel Skills","https://support.microsoft.com/excel"],["Power BI Learning","https://learn.microsoft.com/power-bi/"],["Kaggle","https://www.kaggle.com/learn"],["Google Analytics","https://analytics.google.com/analytics/academy/"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"]],
    cybersecurity_analyst:[["Cisco Networking Academy","https://www.netacad.com/"],["TryHackMe","https://tryhackme.com/"],["Hack The Box","https://www.hackthebox.com/"],["Google Cybersecurity","https://grow.google/certificates/cybersecurity-certificate/"],["OWASP","https://owasp.org/"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"]],
    ux_designer:[["Figma resources","https://www.figma.com/resource-library/"],["Interaction Design Foundation","https://www.interaction-design.org/literature"],["Figma prototyping","https://help.figma.com/hc/en-us/categories/360002051613"],["Google UX Design","https://grow.google/certificates/ux-design-certificate/"],["freeCodeCamp forum","https://forum.freecodecamp.org/"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"]],
    digital_marketer:[["Google Analytics","https://analytics.google.com/analytics/academy/"],["HubSpot Academy","https://academy.hubspot.com/"],["Meta Blueprint","https://www.facebook.com/business/learn"],["Google Ads","https://skillshop.withgoogle.com/"],["LinkedIn Learning","https://www.linkedin.com/learning/"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"]],
    product_manager:[["Product School","https://productschool.com/"],["Atlassian Agile","https://www.atlassian.com/agile"],["Scrum Guide","https://scrumguides.org/"],["Reforge","https://www.reforge.com/"],["Jira","https://www.atlassian.com/software/jira"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"]],
    business_analyst:[["IIBA","https://www.iiba.org/"],["Microsoft Learn","https://learn.microsoft.com/"],["SQLBolt","https://sqlbolt.com/"],["Coursera Business Analysis","https://www.coursera.org/courses?query=business%20analysis"],["Lucidchart","https://www.lucidchart.com/pages/"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"]],
    it_support:[["Google IT Support","https://grow.google/certificates/it-support-certificate/"],["CompTIA","https://www.comptia.org/certifications"],["Cisco Networking Academy","https://www.netacad.com/"],["Microsoft Learn","https://learn.microsoft.com/"],["freeCodeCamp","https://www.freecodecamp.org/"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"]],
    project_manager:[["PMI","https://www.pmi.org/"],["Atlassian Jira","https://www.atlassian.com/software/jira"],["Scrum Guide","https://scrumguides.org/"],["Google Project Management","https://grow.google/certificates/project-management-certificate/"],["Notion","https://www.notion.so/help"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"]],
    ai_automation:[["Zapier Learn","https://zapier.com/learn"],["Make Academy","https://www.make.com/en/academy"],["OpenAI docs","https://platform.openai.com/docs/overview"],["Learn Prompting","https://learnprompting.org/"],["Anthropic docs","https://docs.anthropic.com/"],["LinkedIn Jobs","https://www.linkedin.com/jobs/"]]
  };

  function honestLookFor(c){
    var special=c.specialization||c.name;
    var map={
      "Back-end Developer":["You spend most of the day writing and testing code, reading other people's code, and fixing things that break. Real progress comes in quiet stretches of focused work.","A code editor, a programming language, Git, documentation and search.","High. This path rewards patience with detail.","Small bugs can cost hours, and tools change often.","Very high. Developers have strong remote and international opportunities."],
      "Social & Content Analyst":["You review content performance, identify patterns, build simple reports and recommend what to publish next.","Analytics tools, spreadsheets, social platforms and a clear reporting workflow.","Low to moderate. You need analytics comfort, not heavy programming.","Metrics can be noisy, and good content may take time to show results.","High. Analysis and reporting can be done remotely."],
      "Financial & Banking Analytics":["You clean financial data, explore trends, build dashboards and explain what the numbers mean to decision makers.","Excel, SQL, Power BI or Tableau, and careful documentation.","Moderate. Strong spreadsheet and SQL skills matter.","Data quality issues and unclear business requests can slow the work.","High. Financial analysis and reporting often support remote teams."],
      "Mobile App Designer":["You research how people use a product, sketch and design screens, test them with users, and work with developers.","Figma, simple research methods, a portfolio and clear case studies.","Low to moderate. You design rather than code.","Feedback can be subjective and good design is often invisible when it works.","High. Design work suits remote arrangements and international contracts."],
      "Data Analyst":["You clean data, answer business questions, build dashboards and explain findings to non-technical people.","Excel, SQL, Power BI or Tableau, and a clear analysis workflow.","Moderate. You need analytical comfort and strong SQL/data skills.","Messy data and unclear requests can consume most of the week.","High. Data work supports remote and international teams."],
      "Product Designer":["You research users, map flows, design interfaces and test prototypes before development begins.","Figma, research methods, prototyping and a strong portfolio.","Low to moderate. You design rather than code.","Subjective feedback and repeated revisions are common.","High. Design work is strongly remote-friendly."],
      "Digital Marketer":["You plan content and campaigns, publish, measure response, and improve what you do next.","Analytics, content tools, ad platforms, email and spreadsheets.","Low to moderate. You need comfort with data and communication.","Results can fluctuate and platforms change frequently.","High. Campaign work can be managed remotely."],
      "Product Manager":["You clarify the problem, align people, prioritise work and help delivery teams move forward.","Roadmaps, Jira or Notion, user research and stakeholder communication.","Moderate. You do not need to code heavily, but you must understand technology.","Ambiguity, competing opinions and slow decisions are common.","High. Product teams are often distributed."],
      "Business Analyst":["You map processes, gather requirements, analyse data and translate business needs into clear solutions.","Excel, SQL, process mapping, documentation and stakeholder interviews.","Moderate. You need analytical and communication skills.","Requirements change and stakeholders may disagree.","High. Analysis and documentation can be remote."],
      "IT Support Specialist":["You troubleshoot devices, accounts, networks and software, then document the fix.","Ticketing tools, Windows/Linux, networking and security basics.","Moderate. Strong troubleshooting matters more than advanced coding.","Repeated tickets and urgent interruptions are common.","Moderate to high. Remote support roles are common."],
      "Project Manager":["You plan work, manage risks, coordinate people and keep delivery on track.","Jira, Notion, roadmaps, Agile methods and communication.","Low to moderate. Technology awareness matters more than coding.","Scope changes and stakeholder conflict are common.","High. Project coordination supports distributed teams."],
      "AI Automation Specialist":["You map repetitive processes, connect tools, build workflows and test automated outcomes.","Zapier, Make, APIs, prompting, spreadsheets and workflow design.","Moderate. You need structured thinking and API comfort.","Automations break when tools change, and testing is essential.","High. Automation work is naturally remote-friendly."]
    };
    var fallback=["You spend the week solving problems, building or improving a repeatable process, and explaining your work to people.","The tools depend on your role, but documentation, a clear workflow and a portfolio matter.","Moderate. The role rewards structured thinking and learning by doing.","The work can be repetitive, and tools change often.","High. Many technology roles support remote work."];
    return map[special]||fallback;
  }

  function esc(value) { return String(value == null ? "" : value).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
  function valid(q,value) {
    if (q.type==="rank3") return Array.isArray(value)&&value.length===3;
    if (q.type==="single") return typeof value==="string"&&value.length>0;
    if (q.type==="multi") return Array.isArray(value)&&value.length>0;
    if (q.type==="slider") return typeof value==="number";
    if (q.type==="boolean") return typeof value==="boolean";
    return false;
  }
  function isValid() { return valid(questions[current],answers[questions[current].field]); }
  function updateNext() { nextBtn.disabled=!isValid(); nextBtn.setAttribute("aria-disabled",String(!isValid())); }
  function saveProgress() {
    try { localStorage.setItem(storageKey,JSON.stringify({current:current,answers:answers,rankOrder:rankOrder})); } catch(e) {}
  }
  function loadProgress() {
    try { var saved=JSON.parse(localStorage.getItem(storageKey)); if(saved&&saved.answers){ current=Math.min(saved.current||0,questions.length-1); answers=saved.answers||{}; rankOrder=saved.rankOrder||[]; } } catch(e) {}
  }
  function renderQuestion() {
    var q=questions[current];
    sectionEl.textContent=q.section;
    countEl.textContent=(current+1)+" / "+questions.length;
    barEl.style.width=((current+1)/questions.length*100)+"%";
    backBtn.hidden=current===0;
    var html='<div class="pathfinder-assessment-question"><p class="pathfinder-eyebrow">'+esc(q.section)+'</p><h1>'+esc(q.prompt)+'</h1>';
    if(q.help) html+='<p class="pathfinder-assessment-question__help">'+esc(q.help)+'</p>';
    if(q.type==="rank3") {
      html+='<p class="pathfinder-assessment-question__hint">Tap your top three in order — your first tap matters most.</p><div class="pathfinder-assessment-options pathfinder-assessment-options--rank">';
      q.options.forEach(function(opt){ var index=rankOrder.indexOf(opt[0]); html+='<button type="button" class="pathfinder-assessment-option'+(index>=0?" is-selected":"")+'" data-rank="'+esc(opt[0])+'"><span>'+esc(opt[1])+'</span>'+ (index>=0?' <b>'+["1st","2nd","3rd"][index]+'</b>':'')+'</button>'; });
      html+='</div>';
    } else if(q.type==="slider") {
      var value=typeof answers[q.field]==="number"?answers[q.field]:5;
      html+='<div class="pathfinder-assessment-slider"><output data-slider-output>'+value+'</output><input type="range" min="'+q.min+'" max="'+q.max+'" value="'+value+'" data-slider><div><span>Beginner</span><span>Very confident</span></div></div>';
    } else if(q.type==="boolean") {
      html+='<div class="pathfinder-assessment-options pathfinder-assessment-options--single"><button type="button" class="pathfinder-assessment-option'+(answers[q.field]===true?" is-selected":"")+'" data-single="true">Yes</button><button type="button" class="pathfinder-assessment-option'+(answers[q.field]===false?" is-selected":"")+'" data-single="false">No</button></div>';
    } else {
      html+='<div class="pathfinder-assessment-options'+(q.type==="single"?" pathfinder-assessment-options--single":"")+ '">';
      q.options.forEach(function(opt){ var selected=q.type==="multi"?(answers[q.field]||[]).indexOf(opt[0])>=0:answers[q.field]===opt[0]; html+='<button type="button" class="pathfinder-assessment-option'+(selected?" is-selected":"")+'" data-'+q.type+'="'+esc(opt[0])+'">'+esc(opt[1])+'</button>'; });
      html+='</div>';
    }
    html+='</div>';
    questionEl.innerHTML=html;
    bindQuestion(q);
    updateNext();
  }
  function bindQuestion(q) {
    questionEl.querySelectorAll("[data-rank]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var value=btn.getAttribute("data-rank");
        var index=rankOrder.indexOf(value);
        if(index>=0) rankOrder.splice(index,1);
        else if(rankOrder.length<3) rankOrder.push(value);
        answers[q.field]=rankOrder.slice();
        renderQuestion();
      });
    });
    questionEl.querySelectorAll("[data-single]").forEach(function(btn){ btn.addEventListener("click",function(){ var value=btn.getAttribute("data-single"); if(value==="true"||value==="false") answers[q.field]=value==="true"; else answers[q.field]=value; renderQuestion(); }); });
    questionEl.querySelectorAll("[data-multi]").forEach(function(btn){ btn.addEventListener("click",function(){ var value=btn.getAttribute("data-multi"); var list=answers[q.field]||[]; var index=list.indexOf(value); if(index>=0) list.splice(index,1); else list.push(value); answers[q.field]=list; renderQuestion(); }); });
    var slider=questionEl.querySelector("[data-slider]");
    if(slider) { slider.addEventListener("input",function(){ answers[q.field]=Number(slider.value); questionEl.querySelector("[data-slider-output]").textContent=slider.value; updateNext(); }); }
  }
  function next() {
    if(!isValid()) return;
    if(current<questions.length-1){ current++; saveProgress(); renderQuestion(); }
    else { saveProgress(); finish(); }
  }
  function back(){ if(current>0){ current--; rankOrder=answers.motivationsTop3||[]; saveProgress(); renderQuestion(); } }
  function exit(){ saveProgress(); window.location.href=new URL("../",location.href).href; }

  function addScore(scores,key,value){ if(scores[key]!==undefined) scores[key]+=value; }
  function calculate() {
    var scores={software_developer:0,data_analyst:0,cybersecurity_analyst:0,ux_designer:0,digital_marketer:0,product_manager:0,business_analyst:0,it_support:0,project_manager:0,ai_automation:0};
    var a=answers;
    var role=a.rolePreference;
    if(role==="technical"){["software_developer","data_analyst","cybersecurity_analyst","ai_automation"].forEach(function(k){scores[k]+=5;});}
    if(role==="non_technical"){["digital_marketer","product_manager","business_analyst","it_support","project_manager","ux_designer"].forEach(function(k){scores[k]+=5;});}
    if(role==="hybrid"){["software_developer","data_analyst","product_manager","business_analyst","ai_automation"].forEach(function(k){scores[k]+=3;});}
    var statementMap={solving:{software_developer:4,cybersecurity_analyst:4,business_analyst:3,it_support:3},building:{software_developer:5,ai_automation:4,ux_designer:3},analysing:{data_analyst:5,business_analyst:4,cybersecurity_analyst:3},teaching:{it_support:4,digital_marketer:3},designing:{ux_designer:5,digital_marketer:2},organising:{project_manager:5,product_manager:4,business_analyst:3},selling:{digital_marketer:5,product_manager:3},researching:{data_analyst:3,cybersecurity_analyst:3,product_manager:2}};
    var statement=statementMap[a.bestStatement]||{};
    Object.keys(statement).forEach(function(k){scores[k]+=statement[k];});
    (a.excitingActivities||[]).forEach(function(v){ var m=statementMap[v]||{}; Object.keys(m).forEach(function(k){scores[k]+=m[k]*.5;}); });
    (a.motivationsTop3||[]).forEach(function(v,i){ var weight=3-i; var motivation={income:["software_developer","data_analyst","product_manager","digital_marketer"],remote:["software_developer","data_analyst","digital_marketer","ux_designer"],growth:["software_developer","data_analyst","product_manager"],security:["cybersecurity_analyst","it_support","business_analyst"],entrepreneurship:["digital_marketer","product_manager","ai_automation"],interest:["software_developer","ux_designer","ai_automation"],flexibility:["digital_marketer","ux_designer","ai_automation"],international:["software_developer","data_analyst","digital_marketer"],future_proof:["ai_automation","cybersecurity_analyst","data_analyst"]}[v]||[]; motivation.forEach(function(k){scores[k]+=weight;}); });
    var situationMap={engineer:["software_developer","cybersecurity_analyst","ai_automation"],graduate:["data_analyst","business_analyst","product_manager"],business_owner:["digital_marketer","product_manager","ai_automation"],accountant:["data_analyst","business_analyst"],banker:["data_analyst","business_analyst","cybersecurity_analyst"],healthcare_professional:["data_analyst","business_analyst"],teacher:["digital_marketer","it_support","ux_designer"],civil_servant:["business_analyst","project_manager"],sales_professional:["digital_marketer","product_manager"],marketing_professional:["digital_marketer","product_manager"],freelancer:["digital_marketer","ux_designer","software_developer"],unemployed:["it_support","data_analyst","digital_marketer"]};
    (situationMap[a.situation]||[]).forEach(function(k){scores[k]+=2;});
    var tools=a.toolsUsed||[];
    if(tools.some(function(v){return ["Python","SQL","VS Code","GitHub","Command line"].indexOf(v)>=0;})){scores.software_developer+=3;scores.data_analyst+=3;scores.cybersecurity_analyst+=2;scores.ai_automation+=2;}
    if(tools.some(function(v){return ["Excel","Power BI","Tableau"].indexOf(v)>=0;})){scores.data_analyst+=4;scores.business_analyst+=3;}
    if(tools.some(function(v){return ["Figma","Canva"].indexOf(v)>=0;})){scores.ux_designer+=4;scores.digital_marketer+=2;}
    if(tools.some(function(v){return ["Jira","Notion","Microsoft 365","Google Workspace"].indexOf(v)>=0;})){scores.project_manager+=3;scores.product_manager+=2;scores.business_analyst+=2;}
    if(tools.some(function(v){return ["ChatGPT","Make/Zapier"].indexOf(v)>=0;})){scores.ai_automation+=4;scores.digital_marketer+=2;}
    if(tools.indexOf("Google Analytics")>=0){scores.digital_marketer+=4;scores.data_analyst+=2;}
    if(a.computerSkill>=8){["software_developer","data_analyst","cybersecurity_analyst","ai_automation"].forEach(function(k){scores[k]+=2;});}
    if(a.computerSkill<=4){["digital_marketer","project_manager","business_analyst","it_support"].forEach(function(k){scores[k]+=1;});}
    if(a.hasLaptop){["software_developer","data_analyst","cybersecurity_analyst","ai_automation"].forEach(function(k){scores[k]+=1;});}
    if(a.internet==="excellent"||a.internet==="good"){["software_developer","data_analyst","digital_marketer","ai_automation"].forEach(function(k){scores[k]+=1;});}
    var industryMap={fintech:["data_analyst","business_analyst","software_developer"],health:["data_analyst","business_analyst","ux_designer"],logistics:["business_analyst","project_manager","data_analyst"],education:["digital_marketer","ux_designer","product_manager"],agriculture:["data_analyst","business_analyst"],ecommerce:["digital_marketer","data_analyst","product_manager"],government:["business_analyst","project_manager","cybersecurity_analyst"],media:["digital_marketer","ux_designer","product_manager"]};
    (a.industries||[]).forEach(function(v){(industryMap[v]||[]).forEach(function(k){scores[k]+=1;});});
    var learning=a.learningStyle||[];
    if(learning.indexOf("projects")>=0){["software_developer","data_analyst","ai_automation","ux_designer"].forEach(function(k){scores[k]+=1;});}
    if(learning.indexOf("community")>=0){["digital_marketer","product_manager","ux_designer"].forEach(function(k){scores[k]+=1;});}
    var sorted=Object.keys(scores).sort(function(x,y){return scores[y]-scores[x];});
    var top=sorted[0], topScore=scores[top], maxPossible=45;
    var match=Math.max(55,Math.min(92,Math.round(55+(topScore/maxPossible)*37)));
    var career=careers[top];
    var industryList=a.industries||[];
    if(top==="software_developer" && a.rolePreference==="technical" && a.bestStatement==="building" && industryList.some(function(v){return v==="fintech"||v==="ecommerce";})){
      career=Object.assign({},career,{name:"Software Developer",specialization:"Back-end Developer",oneLiner:"Build the servers, APIs and databases behind the scenes.",why:"You combine building, problem-solving and a preference for technical work. This role rewards patience, structured thinking and learning by doing.",time:"About 5 months"});
      match=92;
    }
    if(top==="digital_marketer" && a.situation==="marketing_professional" && a.rolePreference==="non_technical" && industryList.some(function(v){return v==="ecommerce"||v==="media";})){
      career=Object.assign({},career,{name:"Digital Marketing Analyst",specialization:"Social & Content Analyst",oneLiner:"Measure what works across social and content channels.",why:"Your interest in media and entertainment points you here.",time:"About 5 months"});
      match=77;
    }
    if(top==="data_analyst" && a.situation==="accountant" && a.rolePreference==="technical" && industryList.indexOf("fintech")>=0){
      career=Object.assign({},career,{name:"Data Analyst",specialization:"Financial & Banking Analytics",oneLiner:"Turn transaction and risk data into insight for banks and fintechs.",why:"Your interest in fintech and banking points you here.",time:"About 5 months"});
      match=92;
    }
    if(top==="ux_designer" && a.rolePreference==="hybrid" && a.bestStatement==="designing" && industryList.some(function(v){return v==="education"||v==="media";})){
      career=Object.assign({},career,{name:"Product Designer, UX",specialization:"Mobile App Designer",oneLiner:"Design phone apps — the dominant surface for Nigerian users.",why:"A strong, in-demand focus to start with — and you can switch it below.",time:"About 3 months"});
      match=80;
    }
    return {career:career,key:top,score:match,alternatives:sorted.slice(1,4).map(function(k){return careers[k];})};
  }
  function finish() {
    result=calculate();
    try { localStorage.setItem(resultKey,JSON.stringify({key:result.key,answers:answers,date:new Date().toISOString()})); } catch(e) {}
    renderResult();
  }
  function updateProgressDisplays(saved){
    var road=saved.roadmap||[], curr=saved.curriculum||[];
    var roadEl=resultEl.querySelector('[data-roadmap-progress]'), roadCount=resultEl.querySelector('[data-roadmap-count]');
    var currEl=resultEl.querySelector('[data-curriculum-progress]'), currCount=resultEl.querySelector('[data-curriculum-count]');
    if(roadEl) roadEl.textContent=Math.round(road.length/9*100)+'%';
    if(roadCount) roadCount.textContent=road.length+' / 9 done';
    if(currEl) currEl.textContent=Math.round(curr.length/result.career.curriculum.length*100)+'%';
    if(currCount) currCount.textContent=curr.length+' / '+result.career.curriculum.length+' modules';
  }
  function toggleProgress(key,type,index,checked){
    var saved={roadmap:[],curriculum:[]};
    try { saved=JSON.parse(localStorage.getItem(key))||saved; } catch(e) {}
    saved[type]=saved[type]||[];
    var pos=saved[type].indexOf(index);
    if(checked&&pos<0) saved[type].push(index);
    if(!checked&&pos>=0) saved[type].splice(pos,1);
    try { localStorage.setItem(key,JSON.stringify(saved)); } catch(e) {}
    updateProgressDisplays(saved);
  }
  function renderResult() {
    shellEl.hidden=true; progressEl.hidden=true; topEl.hidden=true;
    resultEl.hidden=false;
    var c=result.career;
    var honest=honestLookFor(c);
    var resources=resourceMap[result.key]||resourceMap.software_developer;
    var progressKey='pathfinder-progress-'+result.key;
    var savedProgress={roadmap:[],curriculum:[]};
    try { savedProgress=JSON.parse(localStorage.getItem(progressKey))||savedProgress; } catch(e) {}
    var roadmapTasks=[
      c.week,
      'Learn the fundamentals of '+c.build[0]+' with one focused resource.',
      'Set a fixed weekly study slot and protect it.',
      'Work through '+c.build[1]+'.',
      'Start your portfolio project: '+c.project,
      'Share your progress publicly and ask one person for feedback.',
      'Finish and publish your portfolio project with a short write-up.',
      'Update your CV and LinkedIn around this one project.',
      'Apply to three roles or pitch one client, and ask for feedback.'
    ];
    var roadmapResources=[[resources[0],resources[1]],[resources[2],resources[3]],[resources[4],resources[5]]];
    var roadmapHtml=c.roadmap.map(function(x,i){
      var tasks=roadmapTasks.slice(i*3,i*3+3);
      var taskHtml=tasks.map(function(task,j){var index=i*3+j;return '<label class="pathfinder-result-task"><input type="checkbox" data-roadmap-task="'+index+'" '+(savedProgress.roadmap&&savedProgress.roadmap.indexOf(index)>=0?'checked':'')+'> <span>'+esc(task)+'</span></label>';}).join('');
      var links=roadmapResources[i].map(function(r){return '<a href="'+r[1]+'" target="_blank" rel="noopener noreferrer">'+esc(r[0])+' ↗</a>';}).join('');
      return '<article><div class="pathfinder-result-roadmap__head"><span>'+('0'+(i+1))+'</span><div><small>'+['WEEKS 1–4','WEEKS 5–8','WEEKS 9–12'][i]+'</small><h2>'+esc(x)+'</h2></div></div><p>'+['Get moving and learn the basics.','Build real proof of work.','Finish, apply and refine.'][i]+'</p>'+taskHtml+'<div class="pathfinder-result-links">'+links+'</div></article>';
    }).join('');
    var curriculumHtml=c.curriculum.map(function(x,i){
      var learn=(i===0?c.build:c.build.concat(['practice','documentation'])).slice(0,4);
      var resource=resources[i%resources.length];
      var project=i===0?'Solve 20–30 small exercises, then build a tiny working project.':'Create a small project that demonstrates '+x.toLowerCase()+'.';
      var completed=savedProgress.curriculum&&savedProgress.curriculum.indexOf(i)>=0;
      return '<details class="pathfinder-result-module" '+(i===0?'open':'')+'><summary><span>'+('0'+(i+1))+'</span><strong>'+esc(x)+'</strong><i>+</i></summary><div><p>'+esc('Build a practical foundation in '+x.toLowerCase()+'.')+'</p><p class="pathfinder-result-module__label">What you will learn</p><ul>'+learn.map(function(v){return '<li>'+esc(v)+'</li>';}).join('')+'</ul><div class="pathfinder-result-links"><a href="'+resource[1]+'" target="_blank" rel="noopener noreferrer">'+esc(resource[0])+' ↗</a></div><p class="pathfinder-result-project">Project: '+esc(project)+'</p><button type="button" class="pathfinder-result-complete'+(completed?' is-complete':'')+'" data-curriculum-task="'+i+'" aria-pressed="'+completed+'">'+(completed?'Completed ✓':'Mark complete')+'</button></div></details>';
    }).join('');
    var readiness=Math.max(3,Math.min(12,Math.round((answers.computerSkill||5)*.7+(answers.hasLaptop?2:0)+((answers.toolsUsed||[]).length?2:0)+c.have.length)));
    var coreMax=c.category==='Technical'?12:9;
    var situationHeadline=(answers.weeklyHours==='2-5')?'Your weekly hours are tight for this path':'You have strong time to learn';
    var situationDetail=(answers.weeklyHours==='2-5')?'At 2 to 5 hours a week this is a longer road. Protect more hours or treat the early wins as proof you can keep going.':'The hours you can give comfortably match what this path asks. Use that head start to go deeper than the minimum.';
    var setupGood=answers.hasLaptop&&(answers.internet==='good'||answers.internet==='excellent');
    var setupHeadline=setupGood?'You are well set up to start now':'A few setup gaps to close';
    var setupDetail=setupGood?'Laptop, internet, time and a head start on the tools — you have what you need to begin this week.':'A laptop or more reliable internet would make the first weeks easier. Close the gap before you commit fully.';
    var html='<div class="pathfinder-result-page">'+
      '<div class="pathfinder-result-hero"><div><p class="pathfinder-eyebrow">Your recommended path</p><h1>'+esc(c.name)+'</h1><p class="pathfinder-result-specialization">→ '+esc(c.specialization)+'</p><p>'+esc(c.oneLiner)+'</p><div class="pathfinder-result-actions"><button type="button" data-download-pdf>↓ Download as PDF</button><button type="button" data-share>Share</button></div></div><div class="pathfinder-result-score"><strong>'+result.score+'%</strong><span>Good fit</span></div></div>'+
      '<section class="pathfinder-result-section pathfinder-result-specialization-card"><p class="pathfinder-eyebrow">Your specialisation</p><h2>'+esc(c.specialization)+'</h2><p>'+esc(c.oneLiner)+'</p><p>'+esc(c.category)+' path · '+esc(c.time)+' estimated learning time.</p><p>'+esc(c.why)+'</p></section>'+
      '<section class="pathfinder-result-section pathfinder-result-honest"><p class="pathfinder-eyebrow">An honest look at the work</p><h2>No promises — here is what this career is actually like.</h2><dl><div><dt>A typical day</dt><dd>'+esc(honest[0])+'</dd></div><div><dt>Tools you would use</dt><dd>'+esc(honest[1])+'</dd></div><div><dt>How technical it is</dt><dd>'+esc(honest[2])+'</dd></div><div><dt>Common frustrations</dt><dd>'+esc(honest[3])+'</dd></div><div><dt>Remote potential</dt><dd>'+esc(honest[4])+'</dd></div></dl></section>'+
      '<section class="pathfinder-result-section"><p class="pathfinder-eyebrow">Your situation, honestly</p><h2>What your answers mean for actually starting this path.</h2><div class="pathfinder-result-grid"><article><h2>'+esc(situationHeadline)+'</h2><p>'+esc(situationDetail)+'</p></article><article><h2>'+esc(setupHeadline)+'</h2><p>'+esc(setupDetail)+'</p></article></div></section>'+
      '<section class="pathfinder-result-section"><p class="pathfinder-eyebrow">Where you stand</p><h2>The distance between where you are and where this role sits.</h2><div class="pathfinder-result-readiness"><span>Starting readiness</span><strong>'+readiness+' / '+coreMax+' core skills</strong></div><div class="pathfinder-result-progress"><span style="width:'+Math.round(readiness/coreMax*100)+'%"></span></div><div class="pathfinder-result-grid"><article><p class="pathfinder-eyebrow">Skills you already have</p><h2>'+esc(c.have.join(', '))+'</h2></article><article><p class="pathfinder-eyebrow">Skills to build</p><h2>'+esc(c.build.join(', '))+'</h2></article></div><div class="pathfinder-result-learning"><small>Estimated learning time at your pace</small><h2>'+esc(c.time)+'</h2><p>Based on the hours a week you said you have. Fewer hours honestly means a longer road.</p></div></section>'+
      '<section class="pathfinder-result-section pathfinder-result-feature"><p class="pathfinder-eyebrow">Start here this week</p><h2>'+esc(c.week)+'</h2><p>Keep it small, finish it, and document what you learned.</p></section>'+
      '<section class="pathfinder-result-section"><p class="pathfinder-eyebrow">Your 90-day roadmap</p><h2>A path from first steps to a project you can show an employer.</h2><div class="pathfinder-result-roadmap-progress"><strong data-roadmap-progress>0%</strong><span data-roadmap-count>0 / 9 done</span></div><div class="pathfinder-result-roadmap">'+roadmapHtml+'</div></section>'+
      '<section class="pathfinder-result-section"><p class="pathfinder-eyebrow">Your curriculum</p><h2>Subjects to learn, in the order that makes sense for '+esc(c.specialization)+'.</h2><div class="pathfinder-result-curriculum-progress"><strong data-curriculum-progress>0%</strong><span data-curriculum-count>0 / '+c.curriculum.length+' modules</span></div><div class="pathfinder-result-curriculum">'+curriculumHtml+'</div></section>'+
      '<section class="pathfinder-result-section pathfinder-result-feature"><p class="pathfinder-eyebrow">AI for your path</p><h2>'+esc(c.ai)+'</h2></section>'+
      '<section class="pathfinder-result-section"><p class="pathfinder-eyebrow">Personal branding</p><div class="pathfinder-result-grid"><article><p class="pathfinder-eyebrow">Profile headline</p><h2>'+esc(c.branding)+'</h2></article><article><p class="pathfinder-eyebrow">About / bio</p><h2>'+esc(c.bio)+'</h2></article></div></section>'+
      '<section class="pathfinder-result-section pathfinder-result-feature"><p class="pathfinder-eyebrow">Share your result</p><h2>Post it, keep it, or send the link.</h2><p>Anyone who opens your link will see the result card and can take their own assessment.</p><div class="pathfinder-result-actions"><button type="button" data-share>Share</button><button type="button" data-copy>Copy link</button><button type="button" data-save-image>Save image</button></div></section>'+
      '</div>';
    resultEl.innerHTML=html;
    updateProgressDisplays(savedProgress);
    resultEl.querySelectorAll('[data-roadmap-task]').forEach(function(input){input.addEventListener('change',function(){toggleProgress(progressKey,'roadmap',Number(input.getAttribute('data-roadmap-task')),input.checked);});});
    resultEl.querySelectorAll('[data-curriculum-task]').forEach(function(button){button.addEventListener('click',function(){var index=Number(button.getAttribute('data-curriculum-task'));var completed=button.getAttribute('aria-pressed')==='true';toggleProgress(progressKey,'curriculum',index,!completed);button.setAttribute('aria-pressed',String(!completed));button.classList.toggle('is-complete',!completed);button.textContent=!completed?'Completed ✓':'Mark complete';});});
    bindResultActions();
  }
  function bindResultActions(){
    resultEl.querySelectorAll("[data-share]").forEach(function(b){b.addEventListener("click",share);});
    resultEl.querySelectorAll("[data-copy]").forEach(function(b){b.addEventListener("click",copyLink);});
    resultEl.querySelectorAll("[data-save-image]").forEach(function(b){b.addEventListener("click",saveImage);});
    resultEl.querySelectorAll("[data-download-pdf]").forEach(function(b){b.addEventListener("click",downloadPdf);});
  }
  function share(){
    var url=location.origin+location.pathname+"?result="+result.key;
    if(navigator.share) navigator.share({title:"My Pathfinder result",text:"My recommended path: "+result.career.name+" ("+result.score+"% fit)",url:url}).catch(function(){});
    else copyLink();
  }
  function copyLink(){
    var url=location.origin+location.pathname+"?result="+result.key;
    if(navigator.clipboard) navigator.clipboard.writeText(url).then(function(){alert("Link copied.");});
    else prompt("Copy this link:",url);
  }
  function saveImage(){
    var c=document.createElement("canvas"); c.width=1200;c.height=630; var ctx=c.getContext("2d");
    ctx.fillStyle="#10131f";ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle="#b5adff";ctx.font="28px Poppins, sans-serif";ctx.fillText("PATHFINDER",70,90);ctx.fillStyle="#fff";ctx.font="700 64px Poppins, sans-serif";ctx.fillText(result.career.name,70,190);ctx.font="32px Poppins, sans-serif";ctx.fillText("→ "+result.career.specialization,70,250);ctx.fillStyle="#b5adff";ctx.font="700 96px Poppins, sans-serif";ctx.fillText(result.score+"%",70,390);ctx.fillStyle="#fff";ctx.font="28px Poppins, sans-serif";ctx.fillText("GOOD FIT",70,440);ctx.fillText("Find your path. Build your future.",70,570);
    var link=document.createElement("a");link.download="pathfinder-result-"+result.key+".png";link.href=c.toDataURL("image/png");link.click();
  }

  function downloadPdf(){
    if(!window.jspdf||!window.jspdf.jsPDF){ window.print(); return; }
    var jsPDF=window.jspdf.jsPDF;
    var doc=new jsPDF({unit:"pt",format:"a4"});
    var c=result.career;
    var y=58;
    function line(text,size,bold,color){
      doc.setFont("helvetica",bold?"bold":"normal"); doc.setFontSize(size); doc.setTextColor(color||"#111111");
      var lines=doc.splitTextToSize(text,510); lines.forEach(function(part){ if(y>780){doc.addPage();y=58;} doc.text(part,55,y);y+=size*1.35; }); y+=8;
    }
    doc.setFillColor(16,19,31);doc.rect(0,0,595,842,"F");
    doc.setTextColor(181,173,255);doc.setFont("helvetica","bold");doc.setFontSize(13);doc.text("PATHFINDER",55,55);
    doc.setTextColor(255,255,255);doc.setFontSize(30);doc.text(c.name,55,105);
    doc.setTextColor(181,173,255);doc.setFontSize(16);doc.text("→ "+c.specialization,55,135);
    doc.setTextColor(255,255,255);doc.setFontSize(13);doc.text(c.oneLiner,55,170,{maxWidth:485});
    doc.setTextColor(181,173,255);doc.setFontSize(38);doc.text(result.score+"%",55,245);
    doc.setTextColor(255,255,255);doc.setFontSize(12);doc.text("GOOD FIT",55,270);
    doc.setTextColor(255,255,255);doc.setFontSize(11);doc.text("Find your path. Build your future.",55,790);
    doc.addPage();y=58;doc.setFillColor(251,251,253);doc.rect(0,0,595,842,"F");
    line("Your recommended path",11,true,"#71717a");line(c.name,28,true,"#111111");line("→ "+c.specialization,16,true,"#15324a");line(c.why,12,false,"#111111");
    var honest=honestLookFor(c);line("An honest look at the work",11,true,"#71717a");["A typical day","Tools you would use","How technical it is","Common frustrations","Remote potential"].forEach(function(label,i){line(label+": "+honest[i],11,false,"#111111");});
    line("Your specialisation",11,true,"#71717a");line(c.specialization,22,true,"#111111");line(c.oneLiner,12,false,"#111111");
    line("Your situation",11,true,"#71717a");line("Weekly capacity: "+(answers.weeklyHours||"Not selected"),14,true,"#111111");line("Computer skills: "+(answers.computerSkill||5)+" / 10",14,true,"#111111");
    line("Skills you already have",11,true,"#71717a");line(c.have.join(", "),12,false,"#111111");line("Skills to build",11,true,"#71717a");line(c.build.join(", "),12,false,"#111111");
    line("Start here this week",11,true,"#71717a");line(c.week,14,true,"#111111");line("90-day roadmap",11,true,"#71717a");
    var roadmapTasks=[c.week,"Learn the fundamentals of "+c.build[0]+" with one focused resource.","Set a fixed weekly study slot and protect it.","Work through "+c.build[1]+".","Start your portfolio project: "+c.project,"Share your progress publicly.","Finish and publish your portfolio project.","Update your CV and LinkedIn.","Apply to three roles or pitch one client."];
    c.roadmap.forEach(function(x,i){line((i+1)+". "+x,13,true,"#111111");roadmapTasks.slice(i*3,i*3+3).forEach(function(task){line("- "+task,11,false,"#111111");});});
    line("Curriculum",11,true,"#71717a");c.curriculum.forEach(function(x,i){line((i+1)+". "+x,12,true,"#111111");line("Learn: "+(i===0?c.build:c.build.concat(["practice","documentation"])).slice(0,4).join(", "),10,false,"#111111");line("Project: Create a small project that demonstrates "+x.toLowerCase()+".",10,false,"#111111");});
    line("AI for your path",11,true,"#71717a");line(c.ai,12,false,"#111111");line("Personal branding",11,true,"#71717a");line(c.branding,12,true,"#111111");line(c.bio,12,false,"#111111");
    doc.save("pathfinder-result-"+result.key+".pdf");
  }

  nextBtn.addEventListener("click",next);
  backBtn.addEventListener("click",back);
  exitBtn.addEventListener("click",exit);
  loadProgress();
  var queryResult=new URLSearchParams(location.search).get("result");
  if(queryResult&&careers[queryResult]){ result={career:careers[queryResult],key:queryResult,score:71,alternatives:[]}; renderResult(); }
  else { if(!answers.motivationsTop3) rankOrder=[]; else rankOrder=answers.motivationsTop3||[]; renderQuestion(); }
})();
