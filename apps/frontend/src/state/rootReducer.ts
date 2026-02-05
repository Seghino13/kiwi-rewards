import { combineReducers } from "@reduxjs/toolkit";
import { methodsReducer } from "./methods/methodsSlice";
import { rewardsReducer } from "./rewards/rewardsSlice";
import { withdrawalReducer } from "./withdrawal/withdrawalSlice";

export const rootReducer = combineReducers({
  rewards: rewardsReducer,
  methods: methodsReducer,
  withdrawal: withdrawalReducer,
});
