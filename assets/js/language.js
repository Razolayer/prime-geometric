/* Preserve the current experiment anchor and selected query across language links. */
document.querySelectorAll('.language-switch a').forEach(link=>{
  link.href=link.getAttribute('href')+location.search+location.hash;
});

// Preserve the published anchor of the original combined Lab III.
if(location.pathname.includes("/03_modular_clocks/")&&location.hash==="#fft-bandas"){
 location.replace("../04_spectral_sieve/"+(document.documentElement.lang==="en"?"index.en.html":"index.html")+location.search+location.hash);
}
