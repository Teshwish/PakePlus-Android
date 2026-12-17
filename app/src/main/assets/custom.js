window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});(function () {
  function run() {
    console.log('适配脚本执行');

    var meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'viewport';
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      'content',
      'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
    );

    document.documentElement.style.width = '100vw';
    document.documentElement.style.maxWidth = '100vw';
    document.documentElement.style.overflowX = 'hidden';

    document.body.style.width = '100vw';
    document.body.style.maxWidth = '100vw';
    document.body.style.overflowX = 'hidden';
    document.body.style.margin = '0';

    // 让常见页面容器按手机宽度显示
    var nodes = document.querySelectorAll('body *');
    nodes.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.width > window.innerWidth) {
        el.style.maxWidth = '100vw';
        el.style.boxSizing = 'border-box';
      }
    });
  }

  run();
  setTimeout(run, 500);
  setTimeout(run, 1500);
  window.addEventListener('load', run);
  window.addEventListener('resize', run);
})();
