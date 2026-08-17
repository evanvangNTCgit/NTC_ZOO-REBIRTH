const APIUrl = `/api/weather`;

/**
 * Gets the weather data for wausau WI.
 * From OpenWeather API
 * 
 * sample return:
 * https://openweathermap.org/api/current?collection=current_forecast
 */
export const getWausauWeather = async () => {
    try {
        const response = await fetch(APIUrl);

        if (response.status == 429) {
            console.warn('Open Weather API limit reached');
            throw new Error('API_LIMIT_REACHED');
        }

        if (!response.ok) {
            // Handle other network errors (404, 500, etc.)
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    }
    catch (e) {
        throw e;
    }
}


// fetch(APIUrl)
// // If there was an error in the call just stop right here and log it for a developer to fix.
//     .then((response) => {
//         if(!response.ok) {
//             console.log(`Error in API Call: ${response.status}: ${response.statusText}`);
//             return;
//         } else {
//             return response.json();
//         }
//     });