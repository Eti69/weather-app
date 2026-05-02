import {BasicInfo} from "./js/views/basic-info.js";
import {TemperatureCard} from "./js/views/temperature-card.js";
import {QueryWeather} from "./js/data/query.js";
import "./styles.css";



const submitBtn = document.getElementById("submit");
const mainContainer = document.querySelector(".main");


const data = await QueryWeather("San Fransisco, California");

BasicInfo(data);

TemperatureCard(data);


submitBtn.addEventListener("click", async () =>{

    const searchInput = document.getElementById("search");

    if(searchInput !== ""){
        mainContainer.innerHTML = `  <div class="basic-info"></div>
            <div class="info-card-container"></div>`;

            searchInput.innerHTML = "";
        

        const data = await QueryWeather(searchInput.value);
        BasicInfo(data);
        TemperatureCard(data);

        
    }

} )





