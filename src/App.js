import './App.css';
import TicketBlock from './components/TicketBlock/TicketBlock.js'

function App() {
  return (
    <div className="wrapper">
      <div className='line'>
        <div className='circle'></div>
        <div className='halfCircleBottom'></div>
        <div className='halfCircleTop'>
        </div>
      </div>
      <TicketBlock/>
    </div>
  );
}

export default App;
