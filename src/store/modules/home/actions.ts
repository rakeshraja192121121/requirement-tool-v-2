import API from '@/services/api';
import {
  GET_HOME_CARDS_START,
  GET_HOME_CARDS_SUCCESS,
  GET_HOME_CARDS_ERROR,
  STORE_FILTER_START,
  STORE_FILTER_SUCCESS,
  STORE_FILTER_ERROR,
} from './methods';
import { Dispatch } from 'redux';
import ApiErrorHandler from '@/services/errorHandlers';
import { toast } from 'turbify-ui-elements';
export const fetchHomeCards =
  ({ values, callBack }: ActionProps) =>
  async (dispatch: Dispatch) => {
    try {
      dispatch({
        type: GET_HOME_CARDS_START,
      });
      const response = await API.get('', values);
      if (response) {
        dispatch({
          type: GET_HOME_CARDS_SUCCESS,
          payload: response?.data,
        });
      }
      if (callBack) {
        callBack(response);
      }
    } catch (error) {
      toast.error(ApiErrorHandler.selectMessage(error));
      dispatch({
        type: GET_HOME_CARDS_ERROR,
        payload: ApiErrorHandler.selectMessage(error),
      });
    }
  };

export const storeFilters =
  ({ values, callBack }: ActionProps) =>
  async (dispatch: Dispatch) => {
    try {
      dispatch({
        type: STORE_FILTER_START,
      });
      const response = await API.post('', values);
      if (response) {
        dispatch({
          type: STORE_FILTER_SUCCESS,
          payload: response?.data,
        });
      }
      if (callBack) {
        callBack(response);
      }
    } catch (error) {
      toast.error(ApiErrorHandler.selectMessage(error));
      dispatch({
        type: STORE_FILTER_ERROR,
        payload: ApiErrorHandler.selectMessage(error),
      });
    }
  };
