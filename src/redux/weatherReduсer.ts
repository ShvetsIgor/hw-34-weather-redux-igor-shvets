export type WeatherState = {
    city: string;
    temp?: number;
    pressure?: number;
    sunset?: number;
    country?: string;
    cityName?: string;
    message?: string;
    loading: boolean;
}

export const initialState: WeatherState = {
    city: '',
    temp: undefined,
    pressure: undefined,
    sunset: undefined,
    country: undefined,
    cityName: undefined,
    message: undefined,
    loading: false
}

export type WeatherAction = {
    type: string;
    payload?: string | object;
}

export const weatherReducer = (state: WeatherState = initialState, action: WeatherAction) => {
    switch (action.type) {

        case "SET_CITY": {
            return {...state, city: action.payload as string, message: undefined}
        }

        case "FETCH_WEATHER_START": {
            return {...state, loading: true, message: undefined}
        }

        case "FETCH_WEATHER_SUCCESS": {
            if (typeof action.payload === "object" && action.payload !== null) {
                const {temp, pressure, sunset, country, cityName} = action.payload as {
                    temp: number,
                    pressure: number,
                    sunset: number,
                    country: string,
                    cityName: string
                }
                return {...state, temp, pressure, sunset, country, cityName, message: undefined, loading: false}
            }
            return state;
        }

        case "FETCH_WEATHER_ERROR": {
            return {...state, message: action.payload as string, loading: false}
        }

        default: {
            return state;
        }
    }
}

