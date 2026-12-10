async function iniciarDashboard(){
 const body=document.body;if(!body||body.dataset.dashboard!=='true')return;
 const totalEl=document.getElementById('totalVentas'),countEl=document.getElementById('totalRegistros'),filteredEl=document.getElementById('filteredTotal'),filter=document.getElementById('categoryFilter');
 try{const res=await fetch('datos/ventas_demo.csv');if(!res.ok)throw new Error('No se pudo cargar el CSV');const raw=(await res.text()).replace(/^\uFEFF/,'').trim().split(/\r?\n/);const headers=raw.shift().split(',');const rows=raw.map(line=>{const c=line.split(',');return Object.fromEntries(headers.map((h,i)=>[h,c[i]]));});
 const amount=r=>Number(r.Importe)||0;const money=n=>'S/ '+n.toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
 totalEl.textContent=money(rows.reduce((s,r)=>s+amount(r),0));countEl.textContent=rows.length;
 function update(){const cat=filter.value;const chosen=cat==='Todas'?rows:rows.filter(r=>r.Categoria===cat);filteredEl.textContent=money(chosen.reduce((s,r)=>s+amount(r),0));}
 filter.addEventListener('change',update);update();
 if(typeof Chart==='undefined')return;
 const products=[...new Set(rows.map(r=>r.Producto))];const productTotals=products.map(p=>rows.filter(r=>r.Producto===p).reduce((s,r)=>s+amount(r),0));
 const months=[...new Set(rows.map(r=>r.Fecha.slice(0,7)))];const monthTotals=months.map(m=>rows.filter(r=>r.Fecha.startsWith(m)).reduce((s,r)=>s+amount(r),0));
 new Chart(document.getElementById('productChart'),{type:'bar',data:{labels:products,datasets:[{label:'Ventas (S/)',data:productTotals,backgroundColor:'#60a5fa',borderRadius:7}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}}}});
 new Chart(document.getElementById('monthChart'),{type:'line',data:{labels:months,datasets:[{label:'Ventas (S/)',data:monthTotals,borderColor:'#2563eb',backgroundColor:'#bfdbfe',fill:true,tension:.3}]},options:{responsive:true,maintainAspectRatio:false}});
 }catch(e){if(totalEl)totalEl.textContent='No disponible';console.error(e);}
}
document.addEventListener('DOMContentLoaded',iniciarDashboard);
