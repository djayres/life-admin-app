/* Demo shell for the ad recording: fake Morgan-family tracker, no Google. */
(function(){
 function ls(k,v){try{localStorage.setItem(k,v)}catch(e){}}
 ls("la_onboarded","1");ls("la_ob_day",new Date().toDateString());ls("la_name","Sarah Morgan");ls("la_sheet_id","DEMO");
 ls("la_wt",JSON.stringify({intro:1,done:1,seen:1}));
 var T=new Date();T.setHours(0,0,0,0);
 function d(n){var x=new Date(T.getTime()+n*864e5);return ("0"+x.getDate()).slice(-2)+"/"+("0"+(x.getMonth()+1)).slice(-2)+"/"+x.getFullYear()}
 function dy(n,yr){var x=new Date(T.getTime()+n*864e5);return ("0"+x.getDate()).slice(-2)+"/"+("0"+(x.getMonth()+1)).slice(-2)+"/"+(yr||x.getFullYear())}
 var S={
  "Renewals":[["Item","Who","Provider","Policy / reference","Due / renewal date","Days left","Last price (£)","How it's paid","Status","Notes","Source","Renewal quote (£)","Documents","Account link","Calendar","Shared"],
   ["Car insurance","Sarah","Harbour Insure","HI-48211",d(6),"","412","Annual card","","","Email"],
   ["MOT","Sarah","Any garage","VW Golf",d(11),"","54.85","Card","","Book a slot"],
   ["Home insurance","Family","Keystone Home","KH-90233",d(19),"","286","Direct Debit","","","Email"],
   ["Car tax","Sarah","DVLA","VW Golf",d(27),"","190","Direct Debit","","","Bank"],
   ["Passport – Ellie","Ellie","HM Passport Office","",d(44),"","53.50","Card","","Renew before summer"],
   ["Breakdown cover","Family","RoadReady","RR-1180",d(63),"","96","Annual card","","","Email"],
   ["Boiler service","Family","Local engineer","",d(85),"","85","Card"],
   ["TV streaming","Family","StreamBox","",d(120),"","10.99","Monthly card"],
   ["Pet insurance – Biscuit","Family","PawCover","PC-5521",d(150),"","18","Direct Debit"]],
  "Monthly bills":[["Bill","Provider","Reference","Day of month","Latest amount (£)","Contract end / type","Notes"],
   ["Energy","Bright Energy","","1","142","Fixed until Mar 2027"],["Mobile x3","Talk Mobile","","8","36","Rolling"],
   ["Water","South West Water","","15","48","Ongoing"],["Council tax","City Council","","1","176","Annual"],
   ["Broadband","FibreNet","","20","32","Ends Sep 2027"],["Gym","Fit Club","","3","29","Rolling"]],
  "To review":[["Found on","Payee","Amount (£)","How often","Last seen","Question","Decision","Decided on","Kind","Due date","Provider","Shared"],
   [d(-3),"StreamPlus","7.99","Monthly",d(-3),"New payment, keep tracking?","","","","","",""]],
  "Change log":[["Date","Change","Detail"]],
  "Status":[["Check","When","Detail"],["Emails",d(0),"All checked"],["Bank",d(-1),"Statement read"]],
  "Family":[["Person","What","Date","End date","Repeats","Kind","Notes","Reminder","Calendar","Shared"],
   ["Mum","Mum's birthday",dy(3,1958),"","Yearly","Birthday","Flowers and lunch"],
   ["Ellie","School nativity",d(9),"","","School","2pm, school hall"],
   ["Jo & Mark","Anniversary",dy(16,2011),"","Yearly","Anniversary"],
   ["Ellie","Dentist",d(21),"","","Appointment","9:30"],
   ["Dad","Dad's birthday",dy(34,1956),"","Yearly","Birthday"],
   ["Ollie","Ollie's birthday",dy(52,2016),"","Yearly","Birthday","Party at the leisure centre"],
   ["Family","Half term",d(70),d(74),"","Holiday"]],
  "Presents":[["For","Present","Occasion","Price (£)","Status","Where from","Added","Notes"],["Mum","Spa voucher","Birthday","60","Idea"]],
  "Notes":[["Person","Title","Body","Updated","Shared"]]
 };
 var mcp={callTool:function(srv,tool,input){
   if(tool==="get_values"){var tab=String(input.range).split("!")[0].replace(/^'|'$/g,"");return Promise.resolve({payload:{values:S[tab]||[]}})}
   if(tool==="search_files")return Promise.resolve({payload:{files:[{id:"DEMO"}]}});
   return Promise.resolve({payload:{}})}};
 window.claude={use:function(c){return c==="mcp"?Promise.resolve(mcp):Promise.reject(new Error("no"))}};
})();
