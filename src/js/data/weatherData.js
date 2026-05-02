export class WeatherData{
    constructor(data){

        this.location = data.resolvedAddress;
        this.time = data.currentConditions.datetime;
        this.day = data.days[0].datetime;

        this.description = data.days[0].description;
        


        this.temp = data.currentConditions.temp;
        this.feelsLike = data.currentConditions.feelslike;
        this.humidity = data.currentConditions.humidity;
        this.conditions = data.currentConditions.conditions; 




        this.precipProbability = data.currentConditions.precipprob;
        this.tempMax = data.days[0].tempmax;
        this.tempMin = data.days[0].tempmin;
        
       
      
       
        this.windSpeed = data.currentConditions.windspeed;
      

        this.icon = data.currentConditions.icon;

    }
}

