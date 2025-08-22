import {useAppDispatch, useAppSelector} from "../redux/hooks.ts";
import {fetchWeatherAction} from "../redux/weatherActions.ts";


const Form = () => {

    const dispatch = useAppDispatch();
    const { city, temp, pressure, sunset, country, cityName, loading, message } = useAppSelector(state => state);

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        dispatch(fetchWeatherAction(city));
    }

    return (
        <div className={'form-block'}>
            <form onSubmit={handleSubmit}>
                <input type="text" name={'city'} placeholder={'Enter city'}
                       onChange={(e) => dispatch({type: "SET_CITY", payload: e.target.value})}/>
                <button type="submit">Get Weather</button>
            </form>

            {loading && <p>"Loading..."</p>}
            {message && <p>{message}</p>}

            {temp !== undefined && (
                <div className={'weather-result'}>
                    <p>Now in {cityName}, {country} - {temp} °C, pressure: {pressure}</p>
                    <p>Sunset: {new Date(sunset! * 1000).toTimeString()}</p>
                </div>
            )}
        </div>
    );
};

export default Form;