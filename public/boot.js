/*
 * Roda antes da página aparecer (arquivo minúsculo).
 * Decide se mostra o loader de entrada: só na 1ª visita e
 * nunca para quem pede menos movimento.
 */
;(function () {
  var html = document.documentElement
  try {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || localStorage.getItem('b14:visited')) html.classList.add('no-intro')
    else localStorage.setItem('b14:visited', '1')
  } catch (e) {
    html.classList.add('no-intro')
  }
})()
