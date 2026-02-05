/* Call Number */
function callNumber(num){
window.location.href="tel:"+num;
}

/* Search Filter */
function searchCards(){
let input=document.getElementById("searchInput").value.toLowerCase();
let cards=document.querySelectorAll(".card");

cards.forEach(card=>{
let text=card.innerText.toLowerCase();
card.style.display=text.includes(input) ? "block" : "none";
});
}

/* Nearby Hospitals */
function findHospitals(){
navigator.geolocation.getCurrentPosition(pos=>{
let lat=pos.coords.latitude;
let lon=pos.coords.longitude;

window.open(`https://www.google.com/maps/search/hospitals/@${lat},${lon},15z`);
});
}

/* Nearby Police */
function findPolice(){
navigator.geolocation.getCurrentPosition(pos=>{
let lat=pos.coords.latitude;
let lon=pos.coords.longitude;

window.open(`https://www.google.com/maps/search/police+station/@${lat},${lon},15z`);
});
}

/* SOS Function */
function sendSOS(){

if(navigator.geolocation){
navigator.geolocation.getCurrentPosition(pos=>{

let lat=pos.coords.latitude;
let lon=pos.coords.longitude;

let message=`SOS! I need help. My location: https://maps.google.com/?q=${lat},${lon}`;

alert("SOS Message Ready:\n"+message);

window.location.href=`sms:?body=${encodeURIComponent(message)}`;

});
}
}
