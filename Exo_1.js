

function calculateAg(birthDate) {
    const diff = Date.now() - birthDate.getTime();
    const age = new Date(diff);
    return Math.abs(age.getUTCFullYear() - 1970);
}

console.log(calculateAg(new Date('1990-05-15')))


