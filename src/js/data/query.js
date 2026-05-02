import {WeatherData} from "./weatherdata.js"

export async function QueryWeather(city){


    try{

    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=us&key=8A3MRBND84VTJJE62DU563EZE&contentType=json`)
    
    if(!response.ok){
        throw new Error(`Response status: ${response.status}`)
    }

    const data = await response.json();
    return new WeatherData(data);

    console.log("Data retrieved");

    } catch(error){
        console.error(error.message);
    }
}


console.log(await QueryWeather("mississauga"));