const now = new Date()


function daysUntil(TargetDate) {
    target = new Date(TargetDate)
    Date = new Date()
    const result =  target.getTime() - Date.getTime()
    const day = Math.floor(result / (1000 * 60 * 60 * 24))
    return day
}

console.log(daysUntil('2025-12-25'))

