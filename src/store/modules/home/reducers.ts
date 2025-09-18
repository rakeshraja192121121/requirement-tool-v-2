import {
  GET_HOME_CARDS_START,
  GET_HOME_CARDS_SUCCESS,
  GET_HOME_CARDS_ERROR,
  STORE_FILTER_START,
  STORE_FILTER_SUCCESS,
  STORE_FILTER_ERROR,
} from './methods';
interface homeReducers extends State {
  data: string[];
  filters: string[];
}
const initialState = {
  data: [],
  filters: [],
  message: null,
  isLoading: false,
  errorMessage: null,
};

export default (
  state: homeReducers = initialState,
  { type, payload }: Action
): homeReducers => {
  switch (type) {
    case GET_HOME_CARDS_START:
      return { ...state, errorMessage: null, isLoading: true };

    case GET_HOME_CARDS_SUCCESS:
      return {
        ...state,
        data: payload || [],
        errorMessage: null,
        isLoading: false,
      };

    case GET_HOME_CARDS_ERROR:
      return {
        ...state,
        errorMessage: payload || null,
        isLoading: false,
      };
    case STORE_FILTER_START:
      return { ...state, errorMessage: null, isLoading: true };

    case STORE_FILTER_SUCCESS:
      return {
        ...state,
        filters: payload || [],
        errorMessage: null,
        isLoading: false,
      };

    case STORE_FILTER_ERROR:
      return {
        ...state,
        errorMessage: payload || null,
        isLoading: false,
      };

    default:
      return state;
  }
};
