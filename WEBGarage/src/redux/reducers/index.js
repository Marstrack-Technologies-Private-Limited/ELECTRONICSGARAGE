import { combineReducers } from "redux";
import loginreducer from "./loginreducer";
import loginstatereducer from "./loginstatereducer";

import divisionTrackerReducer from "./divisionTrackerReducer";

const rootReducers = combineReducers({
  loginreducer,
  loginstatereducer,

  divisionTrackerReducer,
});

export default rootReducers;
