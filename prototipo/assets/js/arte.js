/* ==========================================================================
   Silva&Silva — sprite de ícones e ilustrações dos produtos
   (ilustrações provisórias: serão substituídas pelas fotos reais)
   ========================================================================== */

window.ARTE_SILVA = `
<svg xmlns="http://www.w3.org/2000/svg" id="arte-silva" aria-hidden="true" focusable="false"
     style="position:absolute;width:0;height:0;overflow:hidden">

  <!-- ============================== ÍCONES ============================== -->
  <symbol id="i-busca" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11" cy="11" r="7"/><path d="m16.4 16.4 4.1 4.1"/>
  </symbol>
  <symbol id="i-carrinho" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M5.8 7h12.4l1.1 12.1a1.6 1.6 0 0 1-1.6 1.7H6.3a1.6 1.6 0 0 1-1.6-1.7L5.8 7Z"/>
    <path d="M9 10V6.2a3 3 0 0 1 6 0V10"/>
  </symbol>
  <symbol id="i-whats" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.6 6.32A7.85 7.85 0 0 0 12.05 4a7.94 7.94 0 0 0-6.9 11.9L4 20l4.2-1.1a7.9 7.9 0 0 0 3.85 1h.01a7.94 7.94 0 0 0 5.54-13.58Zm-5.54 12.2h-.01a6.6 6.6 0 0 1-3.36-.92l-.24-.14-2.5.65.67-2.43-.16-.25a6.6 6.6 0 1 1 5.6 3.1Zm3.62-4.94c-.2-.1-1.17-.58-1.35-.64-.18-.07-.31-.1-.44.1-.13.2-.51.64-.62.77-.11.13-.23.15-.42.05a5.4 5.4 0 0 1-1.6-.99 6 6 0 0 1-1.1-1.37c-.12-.2 0-.31.08-.41.09-.1.2-.23.3-.35.1-.12.13-.2.2-.33.06-.13.03-.25-.02-.35-.05-.1-.44-1.07-.6-1.46-.16-.38-.32-.33-.44-.33h-.38c-.13 0-.34.05-.52.25-.18.2-.68.67-.68 1.62 0 .96.7 1.88.8 2.01.1.13 1.37 2.1 3.33 2.94.47.2.83.32 1.11.41.47.15.9.13 1.23.08.38-.06 1.17-.48 1.33-.94.16-.46.16-.86.11-.94-.04-.08-.17-.13-.37-.23Z"/>
  </symbol>
  <symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
    <path d="M4 7h16M4 12h16M4 17h16"/>
  </symbol>
  <symbol id="i-fechar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
    <path d="M6 6l12 12M18 6 6 18"/>
  </symbol>
  <symbol id="i-estrela" viewBox="0 0 24 24" fill="currentColor">
    <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"/>
  </symbol>
  <symbol id="i-coracao" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
    <path d="M12 20.3s-7.4-4.4-9.2-9A5 5 0 0 1 12 6.6a5 5 0 0 1 9.2 4.7c-1.8 4.6-9.2 9-9.2 9Z"/>
  </symbol>
  <symbol id="i-seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </symbol>
  <symbol id="i-seta-esq" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M19 12H5M11 18l-6-6 6-6"/>
  </symbol>
  <symbol id="i-caminhao" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2.5 6.5h11v9h-11z"/><path d="M13.5 9.5h3.6l3.4 3.4v2.6h-7"/>
    <circle cx="6.5" cy="18" r="1.7"/><circle cx="17" cy="18" r="1.7"/>
  </symbol>
  <symbol id="i-escudo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 21s7-3.2 7-9V5.5L12 3 5 5.5V12c0 5.8 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/>
  </symbol>
  <symbol id="i-cartao" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h3"/>
  </symbol>
  <symbol id="i-atendimento" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 13v-1a8 8 0 0 1 16 0v1"/>
    <path d="M4 13h3v6H5.5A1.5 1.5 0 0 1 4 17.5V13Z"/>
    <path d="M20 13h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5V13Z"/>
  </symbol>
  <symbol id="i-filtro" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
    <path d="M4 7h10M18 7h2M4 17h2M10 17h10"/>
    <circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>
  </symbol>
  <symbol id="i-instagram" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
    <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/>
    <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/>
  </symbol>
  <symbol id="i-facebook" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14.5 8.5H17V5h-2.5C12.6 5 11 6.6 11 8.5V11H8.5v3.5H11V21h3.5v-6.5H17l.5-3.5h-3V8.9c0-.2.2-.4.5-.4Z"/>
  </symbol>
  <symbol id="i-telefone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"/>
  </symbol>
  <symbol id="i-email" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>
  </symbol>
  <symbol id="i-relogio" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>
  </symbol>
  <symbol id="i-local" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
    <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>
  </symbol>
  <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="m5 12.5 4.5 4.5L19 7.5"/>
  </symbol>
  <symbol id="i-mais" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
    <path d="M12 5v14M5 12h14"/>
  </symbol>
  <symbol id="i-menos" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
    <path d="M5 12h14"/>
  </symbol>
  <symbol id="i-lixeira" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 7h16M9.5 7V5h5v2M6.5 7l1 13h9l1-13"/>
  </symbol>
  <symbol id="i-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="m6 9 6 6 6-6"/>
  </symbol>
  <symbol id="i-chevron-dir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="m9 6 6 6-6 6"/>
  </symbol>
  <symbol id="i-troca" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 9a8 8 0 0 1 13.5-3L20 8"/><path d="M20 4v4h-4"/>
    <path d="M20 15a8 8 0 0 1-13.5 3L4 16"/><path d="M4 20v-4h4"/>
  </symbol>
  <symbol id="i-pix" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
    <path d="M12 3.2 20.8 12 12 20.8 3.2 12 12 3.2Z"/><path d="m8.4 12 3.6-3.6 3.6 3.6-3.6 3.6L8.4 12Z"/>
  </symbol>
  <symbol id="i-olho" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>
  </symbol>

  <!-- ========================== ILUSTRAÇÕES ============================ -->
  <symbol id="art-colchao" viewBox="0 0 400 300">
    <ellipse cx="200" cy="252" rx="146" ry="13" fill="#e8e9df"/>
    <g transform="rotate(-9 128 106)">
      <rect x="84" y="84" width="96" height="56" rx="20" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
      <path d="M99 111h66" stroke="#eff0df" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/>
    </g>
    <g transform="rotate(7 276 106)">
      <rect x="220" y="88" width="96" height="56" rx="20" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
      <path d="M235 115h66" stroke="#eff0df" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/>
    </g>
    <rect x="66" y="128" width="268" height="44" rx="22" fill="#fdf8d0"/>
    <rect x="66" y="152" width="268" height="82" rx="16" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
    <path d="M88 164h224" stroke="#e9eadf" stroke-width="3" stroke-dasharray="1 12" stroke-linecap="round"/>
    <path d="M88 186h224" stroke="#f4f4ed" stroke-width="3" stroke-linecap="round"/>
    <rect x="84" y="200" width="232" height="14" rx="7" fill="#fee246" opacity=".9"/>
    <circle cx="330" cy="66" r="27" fill="#fee246" opacity=".12"/>
    <circle cx="330" cy="66" r="10" fill="#fee246" opacity=".4"/>
  </symbol>

  <symbol id="art-cama" viewBox="0 0 400 300">
    <ellipse cx="200" cy="254" rx="150" ry="13" fill="#e8e9df"/>
    <rect x="56" y="72" width="120" height="154" rx="18" fill="#16121c"/>
    <rect x="72" y="88" width="88" height="122" rx="12" fill="#0a1d46"/>
    <path d="M86 112h60M86 134h60" stroke="#fee246" stroke-width="3" opacity=".85" stroke-linecap="round"/>
    <rect x="112" y="132" width="96" height="44" rx="16" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
    <rect x="196" y="140" width="72" height="36" rx="13" fill="#fdfbf3" stroke="#e9eadf" stroke-width="2"/>
    <rect x="84" y="160" width="292" height="34" rx="16" fill="#fdf8d0"/>
    <rect x="84" y="176" width="292" height="58" rx="12" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
    <rect x="84" y="206" width="292" height="28" rx="8" fill="#fee246" opacity=".85"/>
    <path d="M96 210h268" stroke="#ffffff" stroke-opacity=".25" stroke-width="2"/>
    <rect x="104" y="234" width="12" height="26" rx="4" fill="#16121c"/>
    <rect x="344" y="234" width="12" height="26" rx="4" fill="#16121c"/>
  </symbol>

  <symbol id="art-sofa" viewBox="0 0 400 300">
    <ellipse cx="200" cy="252" rx="152" ry="14" fill="#e8e9df"/>
    <rect x="64" y="112" width="272" height="64" rx="18" fill="#fdf8d0" stroke="#e7e8dc" stroke-width="2"/>
    <rect x="50" y="138" width="44" height="90" rx="20" fill="#fee246"/>
    <rect x="306" y="138" width="44" height="90" rx="20" fill="#fee246"/>
    <rect x="82" y="102" width="112" height="66" rx="18" fill="#fdf8d0" stroke="#e7e8dc" stroke-width="2"/>
    <rect x="206" y="102" width="112" height="66" rx="18" fill="#fdf8d0" stroke="#e7e8dc" stroke-width="2"/>
    <rect x="82" y="176" width="236" height="40" rx="14" fill="#fdfbf3"/>
    <rect x="82" y="166" width="236" height="54" rx="15" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
    <path d="M100 184h200" stroke="#fbf8de" stroke-width="3" stroke-dasharray="1 10" stroke-linecap="round"/>
    <rect x="96" y="212" width="12" height="24" rx="4" fill="#16121c"/>
    <rect x="292" y="212" width="12" height="24" rx="4" fill="#16121c"/>
    <g transform="rotate(-10 160 130)">
      <rect x="136" y="112" width="48" height="38" rx="12" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
    </g>
  </symbol>

  <symbol id="art-guarda-roupa" viewBox="0 0 400 300">
    <ellipse cx="200" cy="268" rx="128" ry="12" fill="#e8e9df"/>
    <rect x="92" y="44" width="216" height="216" rx="12" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
    <rect x="106" y="58" width="90" height="188" rx="6" fill="#fdfbf3" stroke="#e9eadf" stroke-width="2"/>
    <rect x="204" y="58" width="90" height="188" rx="6" fill="#fdfbf3" stroke="#e9eadf" stroke-width="2"/>
    <rect x="196" y="58" width="4" height="188" fill="#e6e8da"/>
    <rect x="106" y="58" width="90" height="13" rx="5" fill="#fee246" opacity=".85"/>
    <rect x="204" y="58" width="90" height="13" rx="5" fill="#fee246" opacity=".85"/>
    <path d="M120 96h64M120 116h64" stroke="#f2f3e8" stroke-width="3" stroke-linecap="round"/>
    <path d="M216 96h64M216 116h64" stroke="#f2f3e8" stroke-width="3" stroke-linecap="round"/>
    <rect x="186" y="142" width="6" height="36" rx="3" fill="#16121c"/>
    <rect x="208" y="142" width="6" height="36" rx="3" fill="#16121c"/>
    <rect x="104" y="258" width="14" height="10" rx="3" fill="#16121c"/>
    <rect x="282" y="258" width="14" height="10" rx="3" fill="#16121c"/>
  </symbol>

  <symbol id="art-mesa" viewBox="0 0 400 300">
    <ellipse cx="200" cy="258" rx="150" ry="12" fill="#e8e9df"/>
    <rect x="112" y="108" width="52" height="76" rx="12" fill="#fdf8d0" stroke="#e7e8dc" stroke-width="2"/>
    <rect x="236" y="108" width="52" height="76" rx="12" fill="#fdf8d0" stroke="#e7e8dc" stroke-width="2"/>
    <rect x="88" y="146" width="16" height="94" rx="6" fill="#16121c"/>
    <rect x="296" y="146" width="16" height="94" rx="6" fill="#16121c"/>
    <rect x="72" y="150" width="256" height="16" rx="8" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
    <rect x="86" y="164" width="228" height="8" rx="4" fill="#fee246" opacity=".85"/>
    <rect x="172" y="112" width="56" height="40" rx="8" fill="#fee246" opacity=".9"/>
    <path d="M200 112V86M186 98l14-14 14 14" stroke="#16121c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="200" cy="82" r="7" fill="#16121c"/>
  </symbol>

  <symbol id="art-poltrona" viewBox="0 0 400 300">
    <ellipse cx="200" cy="250" rx="130" ry="13" fill="#e8e9df"/>
    <rect x="96" y="108" width="208" height="76" rx="20" fill="#fdf8d0" stroke="#e7e8dc" stroke-width="2"/>
    <rect x="72" y="138" width="44" height="94" rx="20" fill="#fee246"/>
    <rect x="284" y="138" width="44" height="94" rx="20" fill="#fee246"/>
    <rect x="98" y="164" width="204" height="58" rx="16" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
    <rect x="118" y="178" width="164" height="30" rx="12" fill="#fdfbf3"/>
    <rect x="124" y="222" width="12" height="24" rx="4" fill="#16121c"/>
    <rect x="264" y="222" width="12" height="24" rx="4" fill="#16121c"/>
    <g transform="rotate(-8 200 136)">
      <rect x="170" y="116" width="60" height="42" rx="13" fill="#ffffff" stroke="#e1e3d5" stroke-width="2"/>
    </g>
  </symbol>
</svg>`;
