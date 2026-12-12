(function(){
const PHONE='918882805630';
const wa=m=>`https://wa.me/${PHONE}?text=${encodeURIComponent(m)}`;
const page=document.body.dataset.page;
const SERVICES=[
['fa-laptop-medical','Laptop Repair','Diagnosis and repair for laptops that are slow, dead or misbehaving.',['Not turning on','Overheating or shutdown','Keyboard or touchpad faults','Charging problems']],
['fa-microchip','Motherboard Repair','Board-level fault finding and repair for power and boot issues.',['No power or no display','Liquid damage','Random restarts','Charging IC faults']],
['fa-display','Screen Replacement','Replacement of cracked, flickering or dim laptop screens.',['Cracked screen','Lines or flicker','Dim display','Touch not working']],
['fa-brands fa-windows','Windows Installation','Clean Windows install with drivers and essential setup.',['Windows will not boot','Slow system','Fresh install','Driver issues']],
['fa-shield-virus','Virus Removal','Malware cleanup and basic protection setup.',['Pop-ups and ads','Browser hijacked','Very slow system','Suspicious files']],
['fa-database','Data Recovery','Attempts to recover files from drives that fail or get formatted.',['Deleted files','Drive not detected','Formatted drive','Corrupted partition']],
['fa-desktop','Desktop Repair','Repair and upgrades for office and home desktop computers.',['PC will not start','Beeping on boot','Component upgrades','Noise or overheating']],
['fa-broom','Laptop Maintenance','Internal cleaning, fresh thermal paste and a general health check.',['Hot and loud fan','Throttling performance','Dust build-up','Preventive servicing']]
];
const GAL=[
['motherboard','Motherboard Repair','Laptop motherboard repair'],['screen','Screen Replacement','Laptop screen replacement'],
['cleaning','Internal Cleaning','Laptop internal cleaning'],['hardware','Hardware Troubleshooting','Hardware troubleshooting'],
['software','Software Installation','Windows installation'],['motherboard','Motherboard Repair','Board-level inspection'],
['screen','Screen Replacement','Display panel fitting'],['cleaning','Internal Cleaning','Fan and heatsink servicing'],['software','Software Installation','Software setup']];
const FAQ=[
['What repair services do you offer?','We repair laptops and desktops: motherboard faults, screens, keyboards, charging issues, plus Windows installation, virus removal, data recovery and maintenance.'],
['Which laptop brands do you support?','We work on most popular brands including Dell, HP, Lenovo, Asus, Acer, Apple and MSI. Message us your exact model to confirm.'],
['Can you replace a cracked laptop screen?','Yes. Share your laptop model on WhatsApp and we will confirm panel availability and give an estimate.'],
['Can you repair a laptop motherboard?','We handle many motherboard faults such as no power, no display and charging problems. After inspection we tell you honestly if a repair is practical.'],
['How do I book a repair?','Send us a message on WhatsApp, call us, or fill in the enquiry form on the Contact page. We will guide you from there.'],
['Do you charge for an estimate?','Please ask us when you enquire. We always share the estimate before starting any repair work.'],
['Which areas do you serve?','Delhi NCR, Gurgaon and Noida.']];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// header + footer
const links=[['index.html','Home','home'],['about.html','About','about'],['services.html','Services','services'],['gallery.html','Our Work','gallery'],['contact.html','Contact','contact']];
$('#site-header').outerHTML=`<header class="nav" id="nav"><div class="wrap nav-in"><a class="logo" href="index.html"><i class="fa-solid fa-laptop-medical"></i>LAPZO<span>FIX</span></a>
<button class="burger" aria-label="Open menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
<nav class="links" id="links">${links.map(l=>`<a href="${l[0]}" class="${l[2]===page?'on':''}">${l[1]}</a>`).join('')}<a class="btn btn-wa" href="${wa('Hello LAPZOFIX, I need help with my laptop.')}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a></nav></div></header>`;
$('#site-footer').outerHTML=`<footer class="foot"><div class="wrap"><div class="foot-g">
<div><a class="logo" href="index.html"><i class="fa-solid fa-laptop-medical"></i>LAPZO<span>FIX</span></a><p>Your Trusted Laptop Repair Partner</p></div>
<div><h4>Pages</h4><ul>${links.map(l=>`<li><a href="${l[0]}">${l[1]}</a></li>`).join('')}<li><a href="faq.html">FAQ</a></li></ul></div>
<div><h4>Services</h4><ul><li>Laptop Repair</li><li>Screen Replacement</li><li>Windows Installation</li><li>Data Recovery</li></ul></div>
<div><h4>Contact</h4><ul><li><a href="tel:+918882805630"><i class="fa-solid fa-phone"></i> +91 8882805630</a></li><li><a href="${wa('Hello LAPZOFIX')}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a></li><li><a href="https://instagram.com/lapzofix_official" target="_blank" rel="noopener"><i class="fa-brands fa-instagram"></i> @lapzofix_official</a></li><li><i class="fa-solid fa-location-dot"></i> Delhi NCR, Gurgaon, Noida</li></ul></div>
</div><div class="foot-b"><span>&copy; LAPZOFIX. All rights reserved.</span><span class="demo-tag">DESIGN DEMO</span></div></div></footer>
<button class="top-btn" id="top" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>`;
// WhatsApp links
$$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
// nav
const nav=$('#nav'),menu=$('#links'),bur=$('.burger');
bur.onclick=()=>{const o=menu.classList.toggle('open');bur.setAttribute('aria-expanded',o);bur.innerHTML=`<i class="fa-solid ${o?'fa-xmark':'fa-bars'}"></i>`};
$$('a',menu).forEach(a=>a.onclick=()=>menu.classList.remove('open'));
const top=$('#top');top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const onS=()=>{nav.classList.toggle('sc',scrollY>10);top.classList.toggle('show',scrollY>500)};addEventListener('scroll',onS,{passive:true});onS();
// services
$$('[data-services]').forEach(el=>{const full=el.dataset.services==='full';
el.innerHTML=SERVICES.map(s=>`<article class="card reveal"><i class="fa-solid ${s[0]}"></i><h3>${s[1]}</h3><p>${s[2]}</p>${full?`<h4>Common problems</h4><ul>${s[3].map(p=>`<li>${p}</li>`).join('')}</ul>`:''}<a class="btn btn-primary" href="${wa('Hello LAPZOFIX, I would like to enquire about: '+s[1])}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Enquire on WhatsApp</a></article>`).join('')});
// gallery
const gi=(g,i)=>`<button class="gi reveal" data-i="${i}" data-c="${g[1]}"><img src="images/${g[0]}.svg" alt="${g[2]}" loading="lazy"><span>${g[2]}</span></button>`;
const gp=$('[data-gallery=preview]');
if(gp)gp.innerHTML=[0,1,2,3,4].map(i=>gi(GAL[i],i)).join('');
const gf=$('[data-gallery=full]');
if(gf){gf.innerHTML=GAL.map(gi).join('');
const cats=['All',...new Set(GAL.map(g=>g[1]))],fl=$('#filters');
fl.innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}" data-f="${c}">${c}</button>`).join('');
fl.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',fl).forEach(x=>x.classList.toggle('on',x===b));$$('.gi',gf).forEach(x=>x.hidden=b.dataset.f!=='All'&&x.dataset.c!==b.dataset.f)}}
const lb=$('#lb');
document.addEventListener('click',e=>{const g=e.target.closest('.gi');if(g&&lb){const d=GAL[g.dataset.i];$('img',lb).src='images/'+d[0]+'.svg';$('img',lb).alt=d[2];$('figcaption',lb).textContent=d[2];lb.hidden=false;return}
if(lb&&!lb.hidden&&(e.target===lb||e.target.closest('.lb-x')))lb.hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape'&&lb)lb.hidden=true});
// faq
$$('[data-faq]').forEach(el=>{const list=el.dataset.faq==='preview'?FAQ.slice(0,5):FAQ;
el.innerHTML=list.map(f=>`<details class="reveal"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')});
// form
const f=$('#enq');
if(f){const sel=f.service;SERVICES.forEach(s=>sel.add(new Option(s[1],s[1])));
const rules={name:v=>v.trim().length>=2||'Enter your full name.',
phone:v=>/^[6-9]\d{9}$/.test(v.replace(/[\s-]/g,'').replace(/^(\+91|91|0)/,''))||'Enter a valid 10-digit Indian mobile number.',
brand:v=>!!v||'Select your laptop brand.',service:v=>!!v||'Select the service you need.',
problem:v=>v.trim().length>=10||'Describe the problem in at least 10 characters.'};
const chk=n=>{const el=f[n],r=rules[n](el.value);el.classList.toggle('bad',r!==true);el.parentElement.querySelector('small').textContent=r===true?'':r;return r===true};
Object.keys(rules).forEach(n=>f[n].addEventListener('input',()=>chk(n)));
f.onsubmit=e=>{e.preventDefault();const ok=Object.keys(rules).map(chk).every(Boolean),box=$('#ok');
if(!ok){box.hidden=true;f.querySelector('.bad').focus();return}
const m=`Hello LAPZOFIX, my name is ${f.name.value}. Laptop: ${f.brand.value}. Service: ${f.service.value}. Problem: ${f.problem.value}. Phone: ${f.phone.value}`;
box.innerHTML=`<b>Demo only:</b> this enquiry was not sent or stored. On the live site it would reach LAPZOFIX. <a href="${wa(m)}" target="_blank" rel="noopener">Try it on WhatsApp</a>.`;box.hidden=false;f.reset()}}
// reveal
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
})();
