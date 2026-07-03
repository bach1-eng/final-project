let API_KEY = "YOUR_API_KEY";



const burger = document.getElementById("burger");

const menu = document.getElementById("menu");


burger.onclick = ()=>{

menu.classList.toggle("active");

}





async function getWeather(){


let city =
document.getElementById("city").value;



let response = await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

);



let data = await response.json();



document.getElementById("weather").innerHTML = `


<h2>${data.name}</h2>

<p>
Temperature: ${data.main.temp} °C
</p>


<p>
Weather: ${data.weather[0].description}
</p>


`;



}





window.addEventListener("scroll",()=>{


let header=document.getElementById("header");


if(window.scrollY>50){

header.style.background="black";

}

else{

header.style.background="#2563eb";

}


});







function acceptCookies(){


localStorage.setItem(
"cookies",
"accepted"
);


document.getElementById("cookie").style.display="none";


}



if(localStorage.getItem("cookies")){


document.getElementById("cookie").style.display="none";


}