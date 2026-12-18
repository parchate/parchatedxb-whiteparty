// Personal guest list code, the same every time for the same name.
// The door page uses this same function to check a code against a name.
function normName(n){
  return (n || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toUpperCase().replace(/[^A-Z ]/g, " ").replace(/\s+/g, " ").trim();
}
function guestCode(name){
  const s = "PARCHATE-WP-2026|" + normName(name);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++){ out += A[h % 32]; h = Math.floor(h / 32) ^ Math.imul(h, 2654435761) >>> 0; h >>>= 0; }
  return "WP-" + out.slice(0, 3) + "-" + out.slice(3);
}
