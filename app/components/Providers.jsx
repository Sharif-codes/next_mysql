'use client'
import { AuthProvider } from '../context/AuthContext';
import { Toaster } from 'react-hot-toast';
import { store } from '../store/store';
import { Provider } from "react-redux";

const Providers = ({children}) => {
    return (
        <Provider store={store}>
          <AuthProvider>{children}</AuthProvider>
          <Toaster></Toaster>
        </Provider>
    );
};

export default Providers;