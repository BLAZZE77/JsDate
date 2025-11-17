function addOneWeek(date){
    date = new Date(date)
    date.setDate(date.getDate() + 7);
    return date
}

console.log(addOneWeek('2024-2-29'));
