import {
startOfMonth,
endOfMonth,
startOfWeek,
endOfWeek,
eachDayOfInterval
} from "date-fns"

export function generateCalendarDays(month:Date){

const startMonth=startOfMonth(month)

const endMonth=endOfMonth(month)

const startDate=startOfWeek(startMonth)

const endDate=endOfWeek(endMonth)

return eachDayOfInterval({

start:startDate,
end:endDate

})

}