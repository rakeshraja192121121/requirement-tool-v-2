import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persist } from '..';
interface reduxProps {
  children: React.ReactNode;
}
const ReduxProvider = ({ children }: reduxProps) => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persist}>{children}</PersistGate>
    </Provider>
  );
};

export default ReduxProvider;
