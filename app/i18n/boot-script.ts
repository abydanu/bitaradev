import { DARK_QUERY, LOCALE_STORAGE_KEY, THEME_STORAGE_KEY } from './config';

/**
 * Berjalan di <head> sebelum halaman digambar.
 * - Tema: data-theme dipasang sesuai pilihan tersimpan atau preferensi OS.
 * - Bahasa: HTML dari server berbahasa Indonesia, jadi untuk pengunjung EN
 *   konten ditahan sampai React selesai menerjemahkan (maksimal 3 detik).
 */
export const bootScript = `(function(){var d=document.documentElement,t=null,l=null;
try{t=localStorage.getItem("${THEME_STORAGE_KEY}");l=localStorage.getItem("${LOCALE_STORAGE_KEY}")}catch(e){}
var dark=t==="dark"||(t!=="light"&&window.matchMedia("${DARK_QUERY}").matches);
d.setAttribute("data-theme",dark?"dark":"light");
if(l==="en"){d.lang="en";d.setAttribute("data-lang-pending","");setTimeout(function(){d.removeAttribute("data-lang-pending")},3000)}})()`;
