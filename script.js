const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}const form=document.querySelector('#contactForm');if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Contactverzoek via Affectum website');const body=encodeURIComponent('Naam: '+d.get('name')+'\nE-mail: '+d.get('email')+'\nTelefoon: '+(d.get('phone')||'Niet opgegeven')+'\nLocatie: '+d.get('location')+'\n\nBericht:\n'+d.get('message'));window.location.href='mailto:info@affectum.nl?subject='+subject+'&body='+body;});}document.querySelectorAll('.faq-list details').forEach(item=>{item.addEventListener('toggle',()=>{if(item.open)document.querySelectorAll('.faq-list details').forEach(other=>{if(other!==item)other.open=false;});});});

/* WhatsApp contact button — shared across every page */
(() => {
  const style = document.createElement('style');
  style.textContent = `
    a.whatsapp-float {
      position: fixed !important;
      right: 22px !important;
      left: auto !important;
      bottom: 22px !important;
      top: auto !important;
      z-index: 2147483000 !important;
      display: inline-flex !important;
      align-items: center;
      gap: 10px;
      padding: 11px 17px 11px 12px;
      border: 0;
      border-radius: 999px;
      background: #25D366;
      color: #fff !important;
      text-decoration: none !important;
      font: 600 14px/1.2 Arial, sans-serif;
      box-shadow: 0 2px 9px rgba(0,0,0,.2);
      cursor: pointer;
    }
    a.whatsapp-float:hover { background:#1ebe5d; color:#fff !important; }
    a.whatsapp-float svg { display:block; width:25px; height:25px; flex:none; fill:currentColor; }
    a.whatsapp-float span { display:inline; }
    @media(max-width:600px) {
      a.whatsapp-float { right:14px !important; left:auto !important; bottom:14px !important; width:52px; height:52px; padding:0; justify-content:center; box-sizing:border-box; }
      a.whatsapp-float span { display:none; }
      a.whatsapp-float svg { width:27px; height:27px; }
    }
  `;
  document.head.appendChild(style);
  if (!document.querySelector('a.whatsapp-float')) {
    const link = document.createElement('a');
    link.className = 'whatsapp-float';
    link.href = 'https://wa.me/31167503368?text=Hallo%20Affectum%2C%20ik%20heb%20een%20vraag.';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Chat met ons via WhatsApp');
    link.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.83 3 3 8.77 3 15.9c0 2.28.6 4.5 1.74 6.46L3 29l6.84-1.78a13.1 13.1 0 0 0 6.2 1.56h.01c7.16 0 13-5.78 13-12.9 0-3.45-1.36-6.69-3.83-9.13A12.96 12.96 0 0 0 16 3zm0 23.6c-1.94 0-3.84-.52-5.48-1.51l-.39-.23-4.06 1.06 1.08-3.93-.25-.4a10.7 10.7 0 0 1-1.65-5.69c0-5.9 4.84-10.7 10.77-10.7 2.87 0 5.57 1.11 7.6 3.13a10.58 10.58 0 0 1 3.16 7.57c0 5.9-4.84 10.7-10.78 10.7zm5.9-8.02c-.32-.16-1.9-.93-2.2-1.03-.3-.11-.52-.16-.74.16-.22.33-.85 1.03-1.04 1.24-.19.22-.38.25-.7.08-.33-.16-1.37-.5-2.6-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.33-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.02-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.14 1.33 3.36c.16.22 2.3 3.5 5.57 4.91.78.34 1.39.54 1.86.69.78.25 1.49.22 2.05.13.63-.1 1.9-.77 2.17-1.51.27-.74.27-1.38.19-1.51-.08-.14-.3-.22-.63-.38z"/></svg><span>Chat met ons via WhatsApp</span>';
    document.body.appendChild(link);
  }
})();
