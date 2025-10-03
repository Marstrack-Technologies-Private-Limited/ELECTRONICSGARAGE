import { legacy_createStore as createStore } from "redux";
import rootReducers from "./reducers/index";

function saveToLocal(state) {
  try {
    const serialisedState = JSON.stringify(state);
    localStorage.setItem("persistentState", serialisedState);
  } catch (e) {
    console.warn(e);
  }
}

function loadFromLocal() {
  try {
    const serialisedState = localStorage.getItem("persistentState");
    if (serialisedState === null) return undefined;
    return JSON.parse(serialisedState);
  } catch (e) {
    console.warn(e);
    return undefined;
  }
}

const store = createStore(rootReducers, loadFromLocal());

store.subscribe(() => saveToLocal(store.getState()));
export default store;
