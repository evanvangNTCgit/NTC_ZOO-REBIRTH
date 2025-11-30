const API_Key = '23217c2e4ccbca2b7c7a9f8b1630b265';
const APIUrl = `https://api.openweathermap.org/data/2.5/weather?lat=44.9591&lon=-89.6301&appid=${API_Key}&units=imperial`;

export const getWausauWeather = fetch(APIUrl)
// If there was an error in the call just stop right here and log it for a developer to fix.
    .then((response) => {
        if(!response.ok) {
            console.log(`Error in API Call: ${response.status}: ${response.statusText}`);
            return;
        } else {
            return response.json();
        }
    });