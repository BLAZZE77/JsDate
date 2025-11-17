function isvalidDate(dateString) {
    const date = new Date(dateString);
    
    let year = date.getFullYear;
    return !isNaN(new Date (dateString)) === true

}
console.log(isvalidDate('2024-11-01'));