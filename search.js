/* search.js — fungsi pencarian di navbar (monstera.html).
   Dipasang di monstera.html tepat sebelum </body>:
   <script src="search.js"></script>
   Daftar yang dicari (halaman, kategori, nama menu) bisa diubah di bagian PAGES dan CAT di bawah. */
/* Pencarian navbar: melebar saat diklik, animasi ketik, 2 rekomendasi keyword */
(function(){
  var CSS='.search{position:relative;background:#fff;border-radius:999px;padding:4px 14px;font-size:13px;color:#888;width:96px;display:flex;align-items:center;gap:6px;cursor:text;transition:width .35s ease,box-shadow .3s}\n.search:focus-within{width:min(320px,52vw);box-shadow:0 0 0 3px rgba(188,154,108,.5)}\n.search svg{width:14px;height:14px;flex:none}\n.si{position:relative;flex:1;min-width:0;height:24px}\n.si input{position:absolute;inset:0;width:100%;border:0;background:transparent;font:inherit;font-size:14px;color:#333}\n.search .si input:focus-visible{outline:0}\n.sx{position:absolute;left:0;top:0;max-width:100%;line-height:24px;white-space:nowrap;overflow:hidden;pointer-events:none;color:#888}\n.sx.typing::after{content:"";display:inline-block;width:1px;height:14px;margin-left:2px;vertical-align:middle;background:var(--gold);animation:blink .8s steps(1) infinite}\n.si input:not(:placeholder-shown)+.sx{display:none}\n@keyframes blink{50%{opacity:0}}\n.sug{position:absolute;top:calc(100% + 8px);right:0;width:100%;min-width:260px;padding:6px;background:#fff;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.25);display:none;z-index:30;font-size:14px}\n.sug.open{display:block;animation:sugin .2s ease}\n@keyframes sugin{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}\n.sug .lb{padding:6px 10px 2px;font-size:11px;letter-spacing:.5px;text-transform:uppercase;color:#999}\n.sug a{display:flex;justify-content:space-between;gap:10px;padding:9px 10px;border-radius:6px;color:var(--head);font-weight:500}\n.sug a small{color:#999;font-weight:400;font-size:12px}\n.sug a:hover,.sug a.hl{background:var(--cream)}\n\n@media(max-width:860px){.nav ul{gap:14px}.nav ul a{font-size:14px}\n.search{display:flex;width:40px;padding:4px 11px}.si{flex:0;width:0;overflow:hidden}\n.search:focus-within{position:absolute;top:19px;right:4%;width:min(320px,86vw);z-index:25}\n.search:focus-within .si{flex:1;width:auto}}';
  /* buat kotak pencarian di navbar (ganti elemen .search lama kalau ada) */
  var oldEl=document.querySelector(".nav .search"),nav=document.querySelector(".nav");
  if(!nav)return;
  var st=document.createElement("style");
  st.textContent=CSS;
  document.head.appendChild(st);
  var f=document.createElement("form");
  f.className="search";f.id="sf";f.setAttribute("role","search");f.setAttribute("autocomplete","off");
  f.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#404942" stroke-width="2.5" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg><div class="si"><input id="sq" type="text" placeholder=" " aria-label="Cari" autocomplete="off"><span class="sx" id="sph">Cari</span></div><div class="sug" id="sug"></div>';
  if(oldEl)oldEl.parentNode.replaceChild(f,oldEl);else nav.appendChild(f);
  var form=document.getElementById("sf"),inp=document.getElementById("sq"),ph=document.getElementById("sph"),sug=document.getElementById("sug");
  if(!form)return;
  var PAGES=[
    {t:"Home",u:"#home",y:"Halaman",k:"beranda utama"},
    {t:"About",u:"#about",y:"Halaman",k:"tentang cerita tim founder pendiri"},
    {t:"Menu",u:"#menu",y:"Halaman",k:"daftar makanan minuman"},
    {t:"Reservasi",u:"#reservasi",y:"Halaman",k:"booking pesan meja"},
    {t:"Galeri",u:"#galeri",y:"Halaman",k:"foto gambar"},
    {t:"FAQ",u:"#faq",y:"Halaman",k:"pertanyaan bantuan"}
  ];
  var CAT={
    makanan:["Makanan","makan nasi ayam","Ayam Wangi,Sego Endok Jomblo,Ayam Hitam,Sego Endok Cumi Ijo,Chicken Pepper Rice,Beef Meltique Mushroom Sauce"],
    minuman:["Minuman","minum jus es segar","Es Jeruk,Jeruk Panas,Air Mineral,Jus Semangka,Jus Mangga,Jus Melon"],
    snacks:["Snacks","camilan","Toast Sandwich,Yakiniku Shortplate Burger,Crispy Chicken Burger,Platter Burger Beef Meltique,Roti Bakar,Pisang Goreng"],
    dessert:["Dessert","es krim gelato manis","Es Krim Cokelat,Es Krim Coffee Black Pink,Es Krim Strawberry Salt Caramel,Es Krim Red Velvet Popcorn,Original Gelato,Waffle"],
    dimsum:["Dimsum","siomay","Siomay Udang,Siomay Mozarella,Udang Rambutan,Lumpia Kulit Tahu,Dimsum Mentai,Siomay Ayam Mercon"],
    coffee:["Coffee","kopi","Ekspresso,Doppio,Japanese Coffe,V60,Kopi Susu Aren,Latte"],
    noncoffee:["Non-Coffe","susu milk","Strawberry Markisa,Mangga Orange,Strawberry Milk,Blueberry Milk,Coconut Milk,Oat Milk"],
    matcha:["Matcha & Tea","teh tea","Matcha Oat Milk,Matcha Tea Milo,Lemon Tea,Markisa Leci Tea,Matcha Latte,Iced Fruit Tea"]
  };
  var ALL=PAGES.slice();
  Object.keys(CAT).forEach(function(key){
    var c=CAT[key],u="#favorit-"+key;
    ALL.push({t:c[0],u:u,y:"Kategori menu",k:c[1]});
    c[2].split(",").forEach(function(n){ALL.push({t:n,u:u,y:"Menu · "+c[0],k:""})});
  });
  var REC=[{t:"Menu Favorit",u:"#favorit",y:"Beranda"},{t:"Reservasi Meja",u:"#reservasi",y:"Halaman"}];

  function find(q){
    q=q.toLowerCase();var r=[];
    ALL.forEach(function(e){
      var n=e.t.toLowerCase(),s=-1;
      if(n.indexOf(q)===0)s=0;else if(n.indexOf(q)>-1)s=1;else if(e.k.indexOf(q)>-1)s=2;
      if(s>-1)r.push([s,e]);
    });
    r.sort(function(a,b){return a[0]-b[0]});
    return r.slice(0,2).map(function(x){return x[1]});
  }
  var hl=-1;
  function render(){
    var q=inp.value.trim(),list,lb;
    if(!q){list=REC;lb="Rekomendasi"}
    else{list=find(q);if(list.length){lb="Hasil pencarian"}else{list=REC;lb="Tidak ditemukan, coba ini"}}
    sug.innerHTML='<div class="lb">'+lb+'</div>'+list.map(function(e){
      return '<a href="'+e.u+'">'+e.t+'<small>'+e.y+'</small></a>';
    }).join("");
    hl=-1;sug.classList.add("open");
  }
  function close(){sug.classList.remove("open");hl=-1}

  /* animasi ketik */
  var PH=["Cari menu favoritmu…","Ayam Wangi","Reservasi meja","Es Jeruk"],pi=0,ci=0,del=false,tm=null;
  function tick(){
    var w=PH[pi],d=del?35:75;
    ci+=del?-1:1;ph.textContent=w.slice(0,ci);
    if(!del&&ci===w.length){del=true;d=1200}
    else if(del&&ci===0){del=false;pi=(pi+1)%PH.length;d=300}
    tm=setTimeout(tick,d);
  }
  function startTyping(){clearTimeout(tm);ph.classList.add("typing");pi=0;ci=0;del=false;tick()}
  function stopTyping(){clearTimeout(tm);ph.classList.remove("typing");ph.textContent="Cari"}

  form.addEventListener("click",function(){inp.focus()});
  inp.addEventListener("focus",function(){startTyping();render()});
  inp.addEventListener("input",render);
  form.addEventListener("focusout",function(e){
    if(!form.contains(e.relatedTarget)){close();if(!inp.value)stopTyping()}
  });
  sug.addEventListener("mousedown",function(e){e.preventDefault()});
  sug.addEventListener("click",function(){setTimeout(openHash,0);close();inp.value="";inp.blur()});
  inp.addEventListener("keydown",function(e){
    var items=sug.querySelectorAll("a");
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){
      e.preventDefault();if(!items.length)return;
      hl=(hl+(e.key==="ArrowDown"?1:-1)+items.length)%items.length;
      [].forEach.call(items,function(a,i){a.classList.toggle("hl",i===hl)});
    }else if(e.key==="Escape"){close();inp.value="";inp.blur()}
  });
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var items=sug.querySelectorAll("a"),a=items[hl>=0?hl:0];
    if(a){location.href=a.getAttribute("href");setTimeout(openHash,0);close();inp.value="";inp.blur()}
  });

  function openHash(){}
})();