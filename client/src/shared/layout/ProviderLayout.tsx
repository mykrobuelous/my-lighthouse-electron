// 📦 LIBRARIES IMPORT
import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import store from '../store/store';
import ModalProvider from '../context/ModalContext/ModalProvider';
import { Toaster } from 'react-hot-toast';

/* ===================================================================== */
/*
🧩 PROVIDER LAYOUT - Enclosed the app with providers.
📶 INPUTS
    - 🧩 Children - the whole app children.
💾 DATA
    - 
📊 STATES
    - 
*/

interface Props {
     children: ReactNode;
}

const ProviderLayout: React.FC<Props> = ({ children }) => {
     return (
          <Provider store={store}>
               <ModalProvider>{children}</ModalProvider>
               <Toaster />
          </Provider>
     );
};

export default ProviderLayout;
