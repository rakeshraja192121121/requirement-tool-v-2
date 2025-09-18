declare interface ActionProps {
  values?: any;
  callBack: any;
}

declare interface Action {
  type: string;
  payload?: any;
}

declare interface State {
  message: string | null;
  isLoading: boolean;
  errorMessage: string | null;
}
