const header = `
<header class="site-header"><div class="container nav-wrap">
<a class="brand" href="index.html"><span class="brand-mark">N</span><span>TG NOX <b>ACADEMY</b><small>EST. 2015</small></span></a>
<button class="menu-toggle" aria-label="Open menu">☰</button>
<nav class="nav-links"><a href="index.html">Home</a><a href="courses.html">Courses</a><a href="index.html#about">About</a><a href="contact.html">Contact</a></nav>
<div class="nav-actions"><button class="lang-btn" data-lang-toggle>বাংলা</button><a class="btn btn-outline btn-small" href="login.html">Login</a><a class="btn btn-primary btn-small" href="register.html">Join Now</a></div>
</div></header>`;
const footer = `<footer class="footer"><div class="container footer-inner"><a class="brand" href="index.html"><span class="brand-mark">N</span><span>TG NOX <b>ACADEMY</b><small>EST. 2015</small></span></a><p>© <span data-year></span> TG NOX ACADEMY. All rights reserved.</p><p class="disclaimer">Educational content only. Trading involves risk; no profit or return is guaranteed.</p></div></footer>`;
document.querySelectorAll("[data-header]").forEach(el=>el.innerHTML=header);
document.querySelectorAll("[data-footer]").forEach(el=>el.innerHTML=footer);
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
document.addEventListener("click",e=>{
  const menu=e.target.closest(".menu-toggle");
  if(menu) document.querySelector(".nav-links")?.classList.toggle("open");
  const lang=e.target.closest("[data-lang-toggle]");
  if(lang){
    const current=document.documentElement.dataset.language||"en";
    const next=current==="en"?"bn":"en";
    document.documentElement.dataset.language=next;
    document.documentElement.lang=next;
    document.querySelectorAll("[data-en][data-bn]").forEach(el=>el.innerHTML=el.dataset[next]);
    document.querySelectorAll("[data-lang-toggle]").forEach(b=>b.textContent=next==="en"?"বাংলা":"English");
    try{localStorage.setItem("nox-language",next)}catch{}
  }
});
document.querySelectorAll("[data-demo-form]").forEach(form=>form.addEventListener("submit",e=>{
  e.preventDefault();
  const msg=form.querySelector(".form-message");
  if(msg) msg.textContent="This is a visual preview. Form submission will be activated after backend integration.";
}));
try{
  const saved=localStorage.getItem("nox-language");
  if(saved==="bn"){
    document.documentElement.dataset.language="bn";document.documentElement.lang="bn";
    document.querySelectorAll("[data-en][data-bn]").forEach(el=>el.innerHTML=el.dataset.bn);
    document.querySelectorAll("[data-lang-toggle]").forEach(b=>b.textContent="English");
  }
}catch{}
