import type {AppDispatch} from "./store.ts";

const api_key = '202e6b9ce38004ad6e2dd5e7ffbab798';

export const fetchWeatherAction = (city: string) => {
    return async (dispatch: AppDispatch) => {
        try {
            dispatch({type: "FETCH_WEATHER_START"});

            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`);
            const data = await res.json();

            if (res.ok) {
                dispatch({
                    type: "FETCH_WEATHER_SUCCESS", payload: {
                        temp: data.main.temp,
                        pressure: data.main.pressure,
                        sunset: data.sys.sunset,
                        country: data.sys.country,
                        cityName: data.name
                    }
                });
            } else {
                dispatch({type: "FETCH_WEATHER_ERROR", payload: data.message});
            }
        } catch (e) {
            dispatch({type: 'FETCH_WEATHER_ERROR', payload: ('Error ' + e)})
        }
    }
}