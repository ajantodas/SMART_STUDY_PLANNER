let chart

let totalHours = 0
let studiedHours = 0

function generate(){

let subject=document.getElementById("subject").value
let daily_hours=document.getElementById("daily_hours").value
let examdate=document.getElementById("examdate").value

fetch("/generate",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
subject:subject,
daily_hours:daily_hours,
examdate:examdate
})

})

.then(res=>res.json())

.then(data=>{

let result=document.getElementById("result")

result.innerHTML=""

data.schedule.forEach(item=>{

let p=document.createElement("p")

p.innerText=item

result.appendChild(p)

})

totalHours = parseFloat(daily_hours) * data.days

studiedHours = 0

drawChart()

})

}

function updateProgress(){

let inputHours=parseFloat(document.getElementById("studied_hours").value)

studiedHours += inputHours

if(studiedHours > totalHours){

studiedHours = totalHours

}

drawChart()

}

function drawChart(){

let remaining = totalHours - studiedHours

let ctx=document.getElementById("chart").getContext("2d")

if(chart) chart.destroy()

chart = new Chart(ctx,{

type:"doughnut",

data:{

labels:["Completed Hours","Remaining Hours"],

datasets:[{

data:[studiedHours,remaining],

backgroundColor:["#28a745","#dc3545"]

}]

}

})

document.getElementById("completed_text").innerText =
"Completed: " + studiedHours + " hours"

document.getElementById("remaining_text").innerText =
"Remaining: " + remaining + " hours"

document.getElementById("total_text").innerText =
"Total Target: " + totalHours + " hours"

}

function darkMode(){

document.body.classList.toggle("dark")

}

function save(){

let text=document.getElementById("result").innerText

fetch("/save",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(text)

})

.then(()=>{

alert("Schedule Saved")

})

}

function load(){

fetch("/load")

.then(res=>res.json())

.then(data=>{

alert(JSON.stringify(data))

})

}

/* Pomodoro Timer */

let time = 1500
let timer

function startTimer(){

timer=setInterval(()=>{

let minutes=Math.floor(time/60)

let seconds=time%60

document.getElementById("time").innerText =
minutes+":"+(seconds<10?"0":"")+seconds

time--

if(time<0){

clearInterval(timer)

alert("Pomodoro Complete!")

}

},1000)

}

function resetTimer(){

clearInterval(timer)

time=1500

document.getElementById("time").innerText="25:00"

}