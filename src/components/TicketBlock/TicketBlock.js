import './TicketBlock.css';
import titleImg from '../../images/logo-mark.svg'
import { useState } from 'react';

function TicketBlock() {

    const [stepTicket, setStepTicket] = useState('Enter data')
    const [name, setName] = useState('')

  return (
    <div className="TBWrapper">
        <div className='TBWrapper__titleImg'>
            <img src={titleImg}/>
            <p>Coding Conf</p>
        </div>
        {stepTicket === 'Enter data' ? (
            <>
                <div className='TBWrapper__titleText'>
                <p>Your  Jorney  to  Coding  Conf</p>
                <p>2026  Starts  Here!</p>
                </div>
                <div className='TBWrapper__subTitle'>
                    Secure your spot at next year's biggest coding conference 
                </div>
                <div className='TBWrapper__content'>
                    <div className='TBWrapper__content_download'>
                        {/*загрузка аватара*/ }
                    </div>

                    <div className='TBWrapper__content_name'>
                        <p>Full Name</p>
                        <input
                            type='text'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className='TBWrapper__content_email'>

                    </div>
                    <div className='TBWrapper__content_gitHubUserName'>

                    </div>
                </div>
            </>
        ) : stepTicket === 'Print ticket' ? (
            <>
            
            </>
        ) : null}
    </div>
  );
}

export default TicketBlock;
