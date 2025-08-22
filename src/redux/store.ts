import {applyMiddleware, createStore} from "redux";
import {thunk} from "redux-thunk";
import {weatherReducer} from "./weatherReduсer.ts";

export const store =
    createStore(weatherReducer, applyMiddleware(thunk));

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;