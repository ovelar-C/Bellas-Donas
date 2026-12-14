export function handleWSP(texto) {
   //const telefono = "5491136155839";
   const telefono = "5493329476935";

   const url = `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
   window.open(url, "_blank");
}
