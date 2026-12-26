/* Each archival record includes a public reference. Replace or extend with approved documentation. */
const projects = [
  {id:"luna-australis",year:2026,period:"2026–2027",title:"Luna Australis",subtitle:"un mare capovolto",venue:"Collegio dei Gesuiti",city:"Mazara del Vallo, Italy",date:"12 December 2026 – 15 February 2027",role:"Curator",artists:"Michele Ciacciofera; Grace Schwindt; Rä di Martino; Corrado Sassi",summary:"An exhibition within Gibellina Capitale Italiana dell’Arte Contemporanea 2026, exploring memory, transformation and reconstruction through painting, photography, sculpture, video and installation.",source:"https://comune.mazaradelvallo.tp.it/it/news/mostra-collettiva-di-arte-contemporanea-luna-australis-un-mare-capovolto",sourceName:"Comune di Mazara del Vallo"},
  {id:"expositio-mundi",year:2026,period:"2026–2027",title:"Expositio Mundi",subtitle:"Lo spazio come medium",venue:"Macerata Musei",city:"Macerata, Italy",date:"July 2026 – January 2027",role:"Curated by Lorenzo Benedetti with Giuliana Pascucci",artists:"Ed Atkins; Joseph Beuys; Catherine Biocca; Paolo Chiasera; Michele Ciacciofera; Adelaide Cioni; Fabrizio Cotognini; Giuseppe Ghezzi; Felix Gonzalez-Torres; Jason Hirata; Oliver Laric; Jonathan Monk; Maurizio Nannucci; Laura Paoletti; Giulio Paolini; Dimitar Solakov; Nedko Solakov; Veit Stratmann; Agnès Thurnauer",summary:"A multi-site exhibition examining the exhibition itself as a language and medium. Historical materials and contemporary artworks meet through the figure of Giuseppe Ghezzi and the emergence of public exhibitions.",source:"https://abamc.it/news-amministrazione/item/expositio-mundi?category_id=4",sourceName:"Accademia di Belle Arti di Macerata"},
  {id:"metamorphosis-overdrive",year:2020,period:"2020",title:"Metamorphosis Overdrive",venue:"Kunstmuseum St. Gallen",city:"St. Gallen, Switzerland",role:"Curator",artists:"Camille Blatrix; Timothée Calame; Rä di Martino; Simon Dybbroe Møller; Guan Xiao; Yngve Holen; Diego Perrone; Ilona Ruegg",summary:"An exploration of technological transformation, objecthood and the changing boundaries of contemporary sculpture through works by eight artists.",source:"https://artviewer.org/metamorphosis-overdrive-at-kunstmuseum-st-gallen/",sourceName:"Art Viewer"},
  {id:"camouflage",year:2019,period:"2019",title:"Camouflage",venue:"Kunstmuseum St. Gallen",city:"St. Gallen, Switzerland",date:"9 February – 16 June 2019",role:"Curator",artists:"Catherine Biocca; Kasia Fudakowski; Grace Schwindt; Zin Taylor",summary:"Four artistic practices exploring the relationship between language, sculptural form and the unexpected meanings concealed within visual expression.",source:"https://www.kunstmuseumsg.ch/ausstellungen/camouflage",sourceName:"Kunstmuseum St. Gallen"},
  {id:"the-humans",year:2018,period:"2018–2019",title:"The Humans",venue:"Kunstmuseum St. Gallen",city:"St. Gallen, Switzerland",role:"Curator",artists:"Francesco Arena; Ed Atkins; Simon Thomson; Rossella Biscotti; Candice Breitz; Daniela Ortiz; Artur Zmijewski",summary:"An exhibition exploring contemporary images, the representation of events and the relationship between art, news media and society.",source:"https://www.kunstmuseumsg.ch/ausstellungen/the-humans",sourceName:"Kunstmuseum St. Gallen"},
  {id:"sculptures-also-die",year:2015,period:"2015",title:"Sculptures Also Die",venue:"CCC Strozzina, Palazzo Strozzi",city:"Florence, Italy",date:"17 April – 26 July 2015",role:"Curator",summary:"An exhibition bringing together thirteen international artists to examine contemporary sculpture and the renewed possibilities of its materials.",source:"https://www.palazzostrozzi.org/en/exhibition/sculptures-also-die/",sourceName:"Fondazione Palazzo Strozzi"},
  {id:"during-the-exhibition",year:2014,period:"2014",title:"During the Exhibition, the Studio Will Be Close",venue:"WIELS",city:"Brussels, Belgium",role:"Curator",summary:"A project connecting the former participants of the WIELS residency programme with its exhibition programme, examining the relationship between the studio and the exhibition space.",source:"https://wiels.org/en/exhibitions/during-the-exhibition-the-studio-will-be-close",sourceName:"WIELS"},
  {id:"room-with-broken-sentence",year:2013,period:"2013",title:"Room with Broken Sentence",subtitle:"Mark Manders",venue:"Dutch Pavilion, 55th Venice Biennale",city:"Venice, Italy",date:"1 June – 24 November 2013",role:"Curator",artists:"Mark Manders",summary:"The official presentation of the Netherlands at the 55th Venice Biennale. Mark Manders developed installations for the Rietveld Pavilion that extended his ongoing artistic vocabulary through new arrangements and sculptures.",source:"https://www.mondriaanfonds.nl/activiteiten/biennale-van-venetie/nederlandse-inzending-2013/",sourceName:"Mondriaan Fund",extra:"https://www.labiennale.org/en/art/2013/biennale-arte-2013-national-participations",extraName:"La Biennale di Venezia"},
  {id:"published-by-abake",year:2011,period:"2011",title:"Published by Åbäke",venue:"De Vleeshal",city:"Middelburg, Netherlands",role:"Curator",artists:"Åbäke",summary:"Part of a series investigating publishing as an artistic, graphic and curatorial practice. The exhibition extended beyond De Vleeshal into other sites in Middelburg.",source:"https://www.vleeshal.nl/archive/published-by-abake",sourceName:"Vleeshal"},
  {id:"beyond-the-dust",year:2011,period:"2011",title:"Beyond the Dust",subtitle:"Artists’ Documents Today",venue:"De Vleeshal",city:"Middelburg, Netherlands",role:"Co-curator with Francesca di Nardo",summary:"A group exhibition addressing artists’ documents and the relationship between archive material and artistic practice.",source:"https://www.vleeshal.nl/archive/beyond-the-dust-artists-documents-today",sourceName:"Vleeshal"},
  {id:"unfolding",year:2011,period:"2011",title:"Unfolding",venue:"De Vleeshal",city:"Middelburg, Netherlands",date:"16 January – 3 March 2011",role:"Curator",summary:"Marking the twentieth anniversary of SBKM, this exhibition revisited the institution’s history through catalogues, invitations, posters, documents and photographs.",source:"https://www.vleeshal.nl/archive/unfolding",sourceName:"Vleeshal"},
  {id:"3500-ljubljana",year:2007,period:"2007",title:"3500 cm²",subtitle:"Art poster project",venue:"Alkatraz Gallery, 27th Biennial of Graphic Arts (accompanying exhibition)",city:"Ljubljana, Slovenia",date:"5–20 September 2007",role:"Curator",summary:"A presentation of the poster project, exploring printed multiples as mobile exhibition spaces and an alternative means of reaching audiences.",source:"https://galerijalkatraz.org/?p=1507",sourceName:"Alkatraz Gallery"}
];
const institutions = [
  {period:"Since 2016",name:"CSAV — Artists’ Research Laboratory",location:"Fondazione Antonio Ratti · Como, Italy",role:"Co-director / Associate director",source:"https://fondazioneratti.org/projects/xxx-csav-artists-research-laboratory-art-poetics-politics"},
  {period:"2017–2022",name:"Kunstmuseum St. Gallen",location:"St. Gallen, Switzerland",role:"Curator of contemporary art",source:"https://www.kunstmuseumsg.ch/ausstellungen/camouflage"},
  {period:"2014–2016",name:"De Appel",location:"Amsterdam, Netherlands",role:"Director",source:"https://www.fondation-pernod-ricard.com/en/person/lorenzo-benedetti"},
  {period:"2009–2010",name:"La Kunsthalle",location:"Mulhouse, France",role:"Guest curator",source:"https://www.deappel.nl/en/curatorial-programme/586-participants"},
  {period:"2008–2014",name:"De Vleeshal",location:"Middelburg, Netherlands",role:"Director",source:"https://www.fkawdw.nl/en/participants/lorenzo_benedetti"},
  {period:"2006–2008",name:"MARTa Herford",location:"Herford, Germany",role:"Curator",source:"https://www.deappel.nl/en/curatorial-programme/586-participants"},
  {period:"Rome",name:"Sound Art Museum",location:"Rome, Italy",role:"Founder",source:"https://www.fondation-pernod-ricard.com/en/person/lorenzo-benedetti"}
];
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const title = p => esc(p.title) + (p.subtitle ? '<small>'+esc(p.subtitle)+'</small>' : '');
const row = p => '<a class="archive-row" href="#project/'+esc(p.id)+'"><time>'+esc(p.period)+'</time><h3>'+title(p)+'</h3><span class="venue">'+esc(p.venue)+'<br>'+esc(p.city)+'</span><span class="arrow" aria-hidden="true">↗</span></a>';
const ext = (link,label) => '<a class="text-link" href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' <span aria-hidden="true">↗</span></a>';
$("featured").innerHTML=projects.slice(0,2).map(p=>'<a class="feature-card" href="#project/'+p.id+'"><div class="card-top"><span>'+esc(p.period)+'</span><span>'+esc(p.city)+'</span></div><h3>'+title(p)+'</h3><div class="card-bottom"><span>'+esc(p.venue)+'</span><span class="arrow" aria-hidden="true">↗</span></div></a>').join("");
$("home-archive").innerHTML=["room-with-broken-sentence","camouflage","sculptures-also-die","unfolding"].map(id=>row(projects.find(p=>p.id===id))).join("");
$("institutions-list").innerHTML=institutions.map(i=>'<a href="'+esc(i.source)+'" target="_blank" rel="noopener noreferrer" class="archive-row institution-row"><span class="date">'+esc(i.period)+'</span><h3>'+esc(i.name)+'<small>'+esc(i.role)+'</small></h3><span class="venue">'+esc(i.location)+'</span><span class="arrow" aria-hidden="true">↗</span></a>').join("");
function renderArchive(){
  const q=$("search").value.trim().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"");
  const period=Number($("period").value);
  const items=projects.filter(p=>(!period||(p.year>=period&&p.year<period+10))&&[p.title,p.subtitle,p.venue,p.city,p.artists,p.period].join(" ").toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").includes(q));
  $("result-count").textContent=items.length+' '+(items.length===1?"exhibition":"exhibitions");
  $("archive").innerHTML=items.map(row).join("")||'<p class="empty-message">No matching exhibitions. Try another search or reset the filters.</p>';
}
$("search").addEventListener("input",renderArchive);
$("period").addEventListener("change",renderArchive);
$("reset").addEventListener("click",()=>{$("search").value="";$("period").value="";renderArchive();$("search").focus()});
renderArchive();
const menu=document.querySelector(".menu-toggle");
const nav=$("navigation");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.querySelector("span").textContent="+"}
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";if(open)closeMenu();else{nav.classList.add("open");menu.setAttribute("aria-expanded","true");menu.querySelector("span").textContent="−"}});
nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
function renderDetail(p){
  $("detail").innerHTML='<a class="detail-back" href="#exhibitions">← Exhibition archive</a><div class="detail-title"><p>'+esc(p.period)+' · '+esc(p.city)+'</p><h1>'+title(p)+'</h1><p>'+esc(p.venue)+'</p></div><div class="detail-layout"><dl><dt>Dates</dt><dd>'+esc(p.date||p.period)+'</dd><dt>Venue</dt><dd>'+esc(p.venue)+'<br>'+esc(p.city)+'</dd><dt>Curatorial role</dt><dd>'+esc(p.role)+'</dd>'+(p.artists?'<dt>Artists / contributors</dt><dd>'+esc(p.artists)+'</dd>':'')+'</dl><div><p class="summary">'+esc(p.summary)+'</p><div class="source-links">'+ext(p.source,p.sourceName)+(p.extra?ext(p.extra,p.extraName):'')+'</div></div></div>';
}
let previousRoute=null;
function route(){
  let hash=location.hash.slice(1)||"home";
  if(hash==="main")return;
  let section=hash, heading="";
  if(hash.startsWith("project/")){const p=projects.find(x=>x.id===hash.slice(8));if(p){section="detail";renderDetail(p);heading=p.title}else section="exhibitions"}
  if(!["home","exhibitions","detail","institutions","writings","research","about"].includes(section))section="home";
  document.querySelectorAll(".view").forEach(v=>v.hidden=v.id!==section);
  document.querySelectorAll("nav a").forEach(a=>{let active=a.hash==="#"+(section==="detail"?"exhibitions":section);a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  document.title=(section==="home"?"":(heading||section.charAt(0).toUpperCase()+section.slice(1))+" — ")+"Lorenzo Benedetti";
  closeMenu();
  window.scrollTo({top:0,behavior:"instant"});
  if(previousRoute!==null)$("main").focus({preventScroll:true});
  previousRoute=hash;
}
window.addEventListener("hashchange",route);
route();
