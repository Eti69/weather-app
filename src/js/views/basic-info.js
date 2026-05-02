import {DOM_creator} from "./helperFunctions.js";
import {format, parseISO, parse} from "date-fns";


export function BasicInfo(data){

    const section = document.querySelector(".basic-info");
    const dateTimeLoc = DOM_creator("div", section, "date-time-loc");

    const locationContainer = DOM_creator("div", dateTimeLoc,"location-container");

    const location = DOM_creator("p", locationContainer, "location-name", null, null, data.location.toUpperCase());

    const dateTimeContainer = DOM_creator("div", dateTimeLoc, "date-time-container");

   

    const time = DOM_creator("p", dateTimeContainer, "time", null,null,format(parse(data.time, "HH:mm:ss", new Date()), "h:mm a"));
    const date = DOM_creator("p", dateTimeContainer, "date", null,null, format(parseISO(data.day), "EEEE, MMMM, d"));

    const tempInfo = DOM_creator("div", dateTimeLoc, "temp-info");

    const temp = DOM_creator("h1", tempInfo,"temperature", null,null, data.temp);

    const conditionBox = DOM_creator("div", tempInfo, "conditionBox");

    const conditions = DOM_creator("p", conditionBox, "conditions", null,null, data.conditions);

    const humidity = DOM_creator("p", conditionBox, "humidity", null,null,`Humidity ${data.humidity}%`);

    const feelsLike = DOM_creator("p", conditionBox, "feels-like", null,null, `Feels Like ${data.feelsLike}`);



}