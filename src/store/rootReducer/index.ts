import { combineReducers } from 'redux';
import { home } from '../modules';
const appReducers = combineReducers({ home });

const rootReducer = (state: any, action: any) => {
  if (action.type === 'AUTH_LOGOUT_SUCCESS') {
    state = undefined;
  }
  return appReducers(state, action);
};

export default rootReducer;
