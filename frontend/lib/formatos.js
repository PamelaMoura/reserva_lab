// "2026-12-10" -> "quinta-feira, 10 de dezembro"
export function formatarData(dataIso) {
return new Date(`${dataIso}T00:00:00`).toLocaleDateString("pt-BR", {
weekday: "long",
day: "2-digit",
month: "long",
});
}
// "08:30:00" -> "08:30"
export function formatarHora(hora) {
return hora?.slice(0, 5) ?? "";
}