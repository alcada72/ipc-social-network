export const formatRelativeTime = (input: string | Date) => {
  const date = new Date(input);
  if (isNaN(date.getTime())) return "Agora mesmo";

  const diff = (Date.now() - date.getTime()) / 1000; // diferença em segundos
  const absDiff = Math.abs(diff);

  if (absDiff < 5) return "Agora mesmo";
  if (absDiff < 60) return `há ${Math.floor(absDiff)} segundo${Math.floor(absDiff) > 1 ? "s" : ""}`;
  if (absDiff < 3600) return `há ${Math.floor(absDiff / 60)} minuto${Math.floor(absDiff / 60) > 1 ? "s" : ""}`;
  if (absDiff < 86400) return `há ${Math.floor(absDiff / 3600)} hora${Math.floor(absDiff / 3600) > 1 ? "s" : ""}`;
if (absDiff < 2592000) return `há ${Math.floor(absDiff / 86400)} dia${Math.floor(absDiff / 86400) > 1 ? "s" : ""}`; 
  if (absDiff < 1728000) return ` em ${input.toLocaleString().split("T")[0]}`;

  if (absDiff < 31536000) {
    const months = Math.floor(absDiff / 2592000);
    return `há ${months} mês${months > 1 ? "es" : ""}`;
  }

  const years = Math.floor(absDiff / 31536000);
  return `há ${years} ano${years > 1 ? "s" : ""}`;
};
