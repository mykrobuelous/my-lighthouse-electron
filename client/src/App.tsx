// 📦 LIBRARIES IMPORT
import AppLayout from './shared/layout/AppLayout';
import ProviderLayout from './shared/layout/ProviderLayout';

/* ===================================================================== */
/*
🧩 APP - The main app for the application.
📶 INPUTS
    - 
💾 DATA
    - 
📊 STATES
    - 
*/

const App = () => {
     return (
          <ProviderLayout>
               <AppLayout />
          </ProviderLayout>
     );
};

export default App;
