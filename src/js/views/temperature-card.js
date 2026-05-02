import {DOM_creator} from "./helperFunctions.js";

export function TemperatureCard(data){

    const infoCardContainer = document.querySelector(".info-card-container");

    const infoCard = DOM_creator("div", infoCardContainer,"info-card");

    const propertyNames = Object.entries({"Precipitation" : `${data.precipProbability} %`,"Max Temp": data.tempMax, "Min Temp": data.tempMin, "Wind": `${data.windSpeed} km/h`});


    const conditions = DOM_creator("h1", infoCard, "description", null, null, data.description);

    for(const [key, value] of propertyNames){

        const entry = DOM_creator("div", infoCard, "info-entry");

        const entryName = DOM_creator("div", entry, "property", null,null,key);

        const entryValue = DOM_creator("div", entry, "property-val", null,null, value);

        

    }


}