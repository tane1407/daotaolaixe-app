import {store} from '@/redux/store';
import {MainNavigation} from '@/routes/MainNavigation';
import React from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Provider} from 'react-redux';

const App = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider style={{flex: 1}}>
        <GestureHandlerRootView>
          <StatusBar
            barStyle={'dark-content'}
            translucent
            backgroundColor={'transparent'}
            hidden={false}
          />
          <MainNavigation />
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;
