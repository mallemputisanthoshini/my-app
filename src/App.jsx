import {UseState} from 'react';
import './App.css';
import CompA from './ComponentA.jsx';
import CompB from './ComponentB.jsx';
import CompC from './ComponentC.jsx';
import './ComponentA.css';
import './ComponentB.css';
import './ComponentC.css';

function App()
{
  return(
    <>
      <h1>Hello from APP</h1>
      <div className='MasterCard'>
        <div className='CompCard'>
          <CompA />
        </div>
        <div className='CompCard'>
          <CompB />
        </div>
        <div className='CompCard'>
          <CompC />
        </div>
      </div>
    </>
  );

}

export default App;