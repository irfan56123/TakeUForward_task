"use client"

import {
format,
isSameMonth,
isSameDay,
isToday
} from "date-fns"

type Props={

day:Date

currentMonth:Date

startDate:Date | null

endDate:Date | null

selectedDate:Date | null



onClick:(day:Date)=>void

}

export default function DateCell({

day,
currentMonth,
startDate,
endDate,
selectedDate,
onClick

}:Props){

const isCurrentMonth=
isSameMonth(day,currentMonth)

const isSelected=
selectedDate &&
isSameDay(day,selectedDate)

const isStart=
startDate &&
isSameDay(day,startDate)

const isEnd=
endDate &&
isSameDay(day,endDate)

const today=isToday(day)

function isInRange(){

if(startDate && endDate){

return day > startDate &&
day < endDate

}

return false

}

let rangeStyle=""

if(isStart){

rangeStyle=
"bg-blue-500 text-white rounded-l-full"

}

else if(isEnd){

rangeStyle=
"bg-blue-500 text-white rounded-r-full"

}

else if(isInRange()){

rangeStyle=
"bg-blue-100 text-gray-800 rounded-none"

}

else if(isSelected){

rangeStyle=
"bg-blue-500 text-white rounded-full"

}

return(

<div

onClick={()=>onClick(day)}

className={`

h-10 flex items-center justify-center

cursor-pointer text-sm transition

${!isCurrentMonth ?
"text-gray-300":"text-gray-700"}

${rangeStyle}

${today ?
"border border-blue-500 font-semibold rounded-full":""}

hover:bg-blue-200

`}

>

{format(day,"d")}

</div>

)

}