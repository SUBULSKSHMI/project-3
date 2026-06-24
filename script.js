const moods = [
{
emoji:"😊",
text:"Happy",
color:"#ffeaa7"
},
{
emoji:"😎",
text:"Cool",
color:"#81ecec"
},
{
emoji:"😍",
text:"Loved",
color:"#fab1a0"
},
{
emoji:"🤩",
text:"Excited",
color:"#74b9ff"
},
{
emoji:"🥳",
text:"Party Mode",
color:"#a29bfe"
}
];

let index = 0;

function changeMood(){

index++;

if(index >= moods.length){
index = 0;
}

document.getElementById("emoji").innerHTML =
moods[index].emoji;

document.getElementById("moodText").innerHTML =
moods[index].text;

document.body.style.background =
moods[index].color;
}