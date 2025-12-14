import './App.css';
import Checkout from './Checkout';
import Header from './Header';
import Home from './Home';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Login';

function App() {

  return (
    <div className='App'>
      <Router>
        <Routes>

          <Route
            path='/checkout'
            element={
              <>
                <Header />
                <Checkout />
              </>
            }
          >
          </Route>

          <Route
            path='/login'
            element={ //https://github.com/vasanthasriram98/E-Commerce
              <>
                <Login />
              </>
            }
          >
          </Route>

          <Route
          path='/'
          element={
            <>
              <Header />
              <Home />
            </>
          }>
          </Route>

        </Routes>
      </Router>
    </div>
  )
}

export default App;
