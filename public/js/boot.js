/* Parser-blocking and external, so it runs before first paint without needing
   an inline-script hash in the CSP. Its only job is to tell the stylesheet
   that JavaScript is available, so progressive-enhancement states can hide
   themselves without ever hiding content from a no-JS visitor. */
document.documentElement.classList.add('js');

/* The site script answers by adding js-ready. If it never arrives, the page
   goes back to its no-JS form, with everything shown and plain menu links. */
setTimeout(function () {
  var root = document.documentElement;
  if (!root.classList.contains('js-ready')) root.classList.remove('js');
}, 5000);
