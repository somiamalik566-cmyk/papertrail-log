"use strict";
(function(root){
  const statuses=["To read","Reading","Read","Revisit"];
  function field(v,max,name,required=false){
    if(v!==undefined&&typeof v!=="string")throw Error(name+" must be text.");
    const s=(v||"").trim();if(required&&!s)throw Error(name+" is required.");
    if(s.length>max)throw Error(name+" is too long.");return s;
  }
  function cleanRecord(r){
    if(!r||typeof r!=="object"||Array.isArray(r))throw Error("Each record must be an object.");
    const title=field(r.title,400,"Title",true),authors=field(r.authors,500,"Authors"),year=field(r.year,4,"Year");
    if(year&&!/^\d{4}$/.test(year))throw Error("Year must be four digits.");
    const url=field(r.url,1000,"Source");
    if(url){let u;try{u=new URL(url)}catch{throw Error("Source must be a complete HTTP or HTTPS URL.");}if(!["http:","https:"].includes(u.protocol))throw Error("Only HTTP or HTTPS source links are supported.");}
    let status=r.status||"To read";if(!statuses.includes(status))throw Error("Unknown reading status.");
    const tags=field(r.tags,240,"Tags").split(",").map(t=>t.trim()).filter(Boolean).filter((t,i,a)=>a.indexOf(t)===i).join(", ");
    return {title,authors,year,url,status,tags,question:field(r.question,2000,"Research question"),method:field(r.method,3000,"Method"),finding:field(r.finding,3000,"Finding"),limitation:field(r.limitation,3000,"Limitations"),notes:field(r.notes,5000,"Notes")};
  }
  function search(records,query,status="All"){
    const q=String(query||"").trim().toLowerCase();
    return records.filter(r=>(status==="All"||r.status===status)&&[r.title,r.authors,r.tags,r.question,r.finding,r.notes].some(s=>String(s||"").toLowerCase().includes(q)));
  }
  function importRecords(text){
    let raw=JSON.parse(text);if(!Array.isArray(raw)||raw.length>500)throw Error("Import an array of up to 500 records.");
    return raw.map(cleanRecord);
  }
  function csv(records){
    const keys=["title","authors","year","url","status","tags","question","method","finding","limitation","notes"];
    function safe(s){let v=String(s??"");if(/^[\s]*[=+\-@]/.test(v)||/^[\t\r\n]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';}
    return keys.join(",")+"\r\n"+records.map(r=>keys.map(k=>safe(r[k])).join(",")).join("\r\n")+"\r\n";
  }
  const api={cleanRecord,search,importRecords,csv,statuses};if(typeof module==="object"&&module.exports)module.exports=api;else root.PaperTrail=api;
})(globalThis);
