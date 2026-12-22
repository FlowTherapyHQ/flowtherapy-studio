(() => {
  const flowChair = location.pathname.endsWith('/corporate-wellness.html');
  if (flowChair) {
    const form = document.querySelector('form.inquiry-form');
    const phone = form?.elements.namedItem('Phone');
    const date = form?.elements.namedItem('Preferred Date');
    const experience = form?.elements.namedItem('FlowChair Experience');

    if (phone && date && experience) {
      for (const field of [phone, date, experience]) {
        if (!field.required) {
          field.required = true;
          field.labels[0]?.append(' *');
        }
      }

      const undecided = experience.options[0];
      if (undecided?.value === '' && undecided.text.trim() === 'Not sure yet') {
        const needsSelection = experience.value === '';
        undecided.value = 'Not sure yet';
        experience.add(new Option('Select one', '', true, needsSelection), undecided);
      }
    }
  }

  // A single masthead for article, service and landing page layouts.
  const header = document.createElement('flow-masthead');
  // Compensate for default browser margins without changing article text margins.
  const bodyStyle = getComputedStyle(document.body);
  if (bodyStyle.marginLeft === '8px' && bodyStyle.marginRight === '8px') {
    header.style.width = '100vw';
    header.style.marginInline = '-8px';
    if (bodyStyle.marginTop === '8px') header.style.marginTop = '-8px';
  }
  const root = header.attachShadow({mode:'open'});
  const fonts = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap';
  if (![...document.styleSheets].some(s=>s.href===fonts) && !Array.from(document.querySelectorAll('link')).some(l=>l.href===fonts)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = fonts;
    document.head.append(link);
  }
  root.innerHTML = `
    <style>
      :host {display:block;grid-column:1/-1;width:100%;position:relative;z-index:100;isolation:isolate}
      header {display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;
        padding:8px 3.5vw;background:#faf7f0;color:#06283e;font:400 16px/1.65 Inter,Arial,sans-serif;
        text-transform:none;letter-spacing:normal;text-align:left}
      .fm-brand {justify-self:start;height:158.4px}
      img {display:block;width:150px;height:150px;object-fit:contain;scale:.75;transform-origin:left center}
      .fm-wordmark {text-align:center;color:#153b52;font:500 clamp(42px,4.8vw,72px)/1.16 "Playfair Display",Georgia,serif;letter-spacing:-.04em;white-space:nowrap}
      .fm-company {display:flex;align-items:center;justify-content:center;gap:14px;margin-top:9px;text-indent:.29em;font:600 clamp(14px,1.3vw,18px)/1.4 Inter,sans-serif;letter-spacing:.29em;text-transform:uppercase;color:#84521f}
      .fm-company::before,.fm-company::after {content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,#bd8a48)}
      .fm-company::after {transform:scaleX(-1)}
      .fm-tools {display:flex;align-items:center;justify-self:end;gap:clamp(12px,2vw,30px)}
      button,summary {display:flex;align-items:center;padding:0;min-height:44px;border:0;background:none;color:inherit;font:400 clamp(1rem,1.4vw,1.25rem)/1.4 Inter,Arial,sans-serif;white-space:nowrap;cursor:pointer}
      button {font-family:Arial,sans-serif}
      summary::-webkit-details-marker {display:none}
      button:hover,summary:hover,button[aria-pressed=true] {color:#884813}
      :focus-visible {outline:2px solid #884813;outline-offset:3px}
      details {position:relative}
      .soul-flow-panel {position:absolute;top:100%;right:0;width:min(352px,89vw);background:#faf7f0;box-shadow:0 8px 26px #06283e33;padding:6px}
      iframe {display:block;max-height:60vh}
      @media(max-width:800px){.fm-brand{height:120.4px}img{width:112px;height:112px}}
      @media(max-width:650px){
        header{grid-template-columns:1fr auto;gap:0 8px}
        .fm-tools{grid-row:1;grid-column:2}
        .fm-wordmark{grid-column:1/-1;grid-row:2;justify-self:center;font-size:clamp(32px,10.5vw,46px);margin:4px auto 12px}
        .fm-company{margin-top:5px}
      }
      @media(max-width:360px){img{width:92px}.fm-brand{width:92px}}
    </style>
    <header class="fm-header">
      <a class="fm-brand" href="/index.html" aria-label="FlowTherapy Massage Co. home"
        ><img
          src="/assets/images/flowtherapy-logo.png"
          alt="FlowTherapy Massage Co." /></a
      >
      <div class="fm-wordmark"><span><em>Flow</em>Therapy</span> <span class="fm-company">Massage Co.</span></div>
      <div class="fm-tools">
        <button id="fm-text" aria-label="Increase text size">A A A</button>
        <details class="soul-flow-player">
          <summary>♫ Soul Flow</summary>
          <div class="soul-flow-panel">
            <iframe
              title="Soul Flow playlist"
              data-src="https://open.spotify.com/embed/playlist/35kOQC6udy7D7cbl1kyhpG?utm_source=generator"
              width="100%"
              height="352"
              frameborder="0"
              allow="
                autoplay;
                clipboard-write;
                encrypted-media;
                fullscreen;
                picture-in-picture;
              "
              loading="lazy"
            >
            </iframe>
          </div>
        </details>

      </div>
    </header>
  `;
  // FlowChair uses a streamlined masthead without the Soul Flow playlist.
  if (flowChair) root.querySelector('.soul-flow-player')?.remove();
  const legacy = document.querySelector('body > .fm-header, .private-events-inner > .preview-header, body > header, #site-header');
  const mobile = document.querySelector('studio-mobile-header');
  if (legacy && legacy.parentElement===document.body) legacy.replaceWith(header);
  else {
    legacy?.remove();
    if (mobile) mobile.replaceWith(header);
    else document.body.prepend(header);
  }
  mobile?.remove();
  const foot=document.querySelector('studio-mobile-footer');
  foot?.style.setProperty("display","none","important");
  const size = root.querySelector('button');
  const player = root.querySelector('details');
  const html = document.documentElement;
  const initialSize = html.style.fontSize;
  size.setAttribute('aria-pressed','false');
  size.addEventListener('click',()=>{
    const active=size.getAttribute('aria-pressed')!=='true';
    size.setAttribute('aria-pressed',String(active));
    html.style.fontSize=active?'125%':initialSize;
  });
  player?.addEventListener('toggle',()=>{
    const frame=player.querySelector('iframe');
    if(player.open && !frame.src) frame.src=frame.dataset.src;
  });
  document.addEventListener('click',e=>{
    if(player?.open && !e.composedPath().includes(player)) player.open=false;
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && player?.open){player.open=false;player.querySelector('summary').focus()}
  });
  document.documentElement.classList.add('sm-ready');
  function followHash(){
    if(location.hash==='#studio-contact'){
      const target=document.getElementById('flow-footer') || document.getElementById('site-footer');
      target?.scrollIntoView();
    }
    if(['#privacy-dialog','#respect-dialog','#accessibility-dialog'].includes(location.hash)){
      const dialog=document.getElementById(location.hash.slice(1));if(dialog && !dialog.open)dialog.showModal();
    }
  }
  addEventListener('hashchange',followHash);
  addEventListener('load',followHash);
  followHash();
})();
