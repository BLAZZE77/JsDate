function formatCustomdate(date){

  const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
                };
    date = new Date(date)       
    return date.toLocaleDateString('fr-FR', options)
}

console.log(formatCustomdate('2024-10-12'))