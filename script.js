const starterPhotos = [
  {title:"Quiet green",category:"nature",src:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=85",alt:"Sunlight filtering through a green forest"},
  {title:"The old street",category:"architecture",src:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85",alt:"A beautiful old city street"},
  {title:"Golden afternoon",category:"everyday",src:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=85",alt:"Warm golden light over a landscape"},
  {title:"Still waters",category:"nature",src:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=85",alt:"Mountain lake and reflections"},
  {title:"Lines & shadows",category:"architecture",src:"https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900&q=85",alt:"Minimal modern architecture"},
  {title:"Little details",category:"everyday",src:"https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=900&q=85",alt:"A calm desk and everyday objects"}
];
let photos = [...starterPhotos], activeFilter = "all", activeIndex = 0;
const grid = document.getElementById("galleryGrid"), count = document.getElementById("photoCount");
function render(){
  let list = photos.map((p,i)=>({...p,index:i})).filter(p=>activeFilter==="all"||p.category===activeFilter);
  if(document.getElementById("sortSelect").value==="az") list.sort((a,b)=>a.title.localeCompare(b.title));
  grid.innerHTML = list.map(p=>`<article class="card" data-index="${p.index}"><div class="thumb"><img src="${p.src}" alt="${escapeHtml(p.alt||p.title)}" loading="lazy"></div><div class="card-meta"><span class="card-title">${escapeHtml(p.title)}</span><span class="category">${escapeHtml(p.category)}</span></div></article>`).join("");
  count.textContent = `${String(photos.length).padStart(2,"0")} PHOTOS`;
  document.getElementById("emptyState").hidden = list.length!==0;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");activeFilter=btn.dataset.filter;render();}));
document.getElementById("sortSelect").addEventListener("change",render);
grid.addEventListener("click",e=>{const card=e.target.closest(".card");if(card)openPhoto(Number(card.dataset.index));});
function openPhoto(i){activeIndex=i;const p=photos[i];document.getElementById("lightboxImage").src=p.src;document.getElementById("lightboxImage").alt=p.alt||p.title;document.getElementById("lightboxCaption").textContent=`${p.title} — ${p.category}`;document.getElementById("lightbox").hidden=false;}
function movePhoto(n){activeIndex=(activeIndex+n+photos.length)%photos.length;openPhoto(activeIndex);}
document.getElementById("closeLightbox").onclick=()=>document.getElementById("lightbox").hidden=true;
document.getElementById("prevPhoto").onclick=()=>movePhoto(-1);document.getElementById("nextPhoto").onclick=()=>movePhoto(1);
document.getElementById("lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox")e.currentTarget.hidden=true;});
document.addEventListener("keydown",e=>{if(document.getElementById("lightbox").hidden)return;if(e.key==="Escape")document.getElementById("lightbox").hidden=true;if(e.key==="ArrowRight")movePhoto(1);if(e.key==="ArrowLeft")movePhoto(-1);});
document.getElementById("uploadTrigger").onclick=()=>document.getElementById("fileInput").click();
document.getElementById("fileInput").addEventListener("change",e=>{
  [...e.target.files].forEach(file=>{if(!file.type.startsWith("image/"))return;const reader=new FileReader();reader.onload=()=>{photos.unshift({title:file.name.replace(/\.[^.]+$/,"").replace(/[-_]/g," "),category:"everyday",src:reader.result,alt:file.name});render();};reader.readAsDataURL(file);});
  e.target.value="";
});
render();
