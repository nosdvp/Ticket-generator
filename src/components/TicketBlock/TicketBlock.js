import './TicketBlock.css';
import titleImg from '../../images/logo-mark.svg'
import { useState } from 'react';

function TicketBlock() {

    const [stepTicket, setStepTicket] = useState('Enter data')

    const [titleName, setTitleName] = useState('Full Name')
    const [name, setName] = useState('')

    const [titleEmail, setTitleEmail] = useState('Email Address')
    const [email, setEmail] = useState('')

    const [titleUserName, setTitleUserName] = useState('GitHub Username')
    const [userName, setUserName] = useState('')

    const testEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    

    const generateTicket = () => {
        if(name === ''){
            setTitleName('This field is required!')
        }else{
            setTitleName('Full Name')
        }

        if(email === ''){
            setTitleEmail('This field is required!')
        }else{
            setTitleEmail('Email Address')
        }

        if(!testEmail){
            setTitleEmail('Please text correct email')
        }else{
            setTitleEmail('Email Address')
        }

        if(userName === ''){
            setTitleUserName('This field is required!')
        }else{
            setTitleUserName('GitHub Username')
        }
    }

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
                        <div className='TBWrapper__content_name_text'>
                            <p className={titleName === 'Full Name' ? 'TBWrapper__content_name_text_correct' : 'TBWrapper__content_name_text_incorrect'}>{titleName}</p>
                        </div>
                        <input
                            className={titleName === 'Full Name' ? 'TBWrapper__content_name_inputCorrect' : 'TBWrapper__content_name_inputIncorrect'}
                            type='text'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder='John Boldman'
                        />
                    </div>

                    <div className='TBWrapper__content_email'>
                        <div className='TBWrapper__content_email_text'>
                            <p className={titleEmail === 'Email Address' ? 'TBWrapper__content_email_text_correct' : 'TBWrapper__content_email_text_incorrect'}>{titleEmail}</p>
                        </div>
                        <input
                            className={titleEmail === 'Email Address' ? 'TBWrapper__content_email_inputCorrect' : 'TBWrapper__content_email_inputIncorrect'}
                            type='text'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='example@gmail.com'
                        />
                    </div>

                    <div className='TBWrapper__content_gitHubUserName'>
                        <div className='TBWrapper__content_gitHubUserName_text'>
                            <p className={titleUserName === 'GitHub Username' ? 'TBWrapper__content_gitHubUserName_text_correct' : 'TBWrapper__content_gitHubUserName_text_incorrect'}>{titleUserName}</p>
                        </div>
                        <input
                            className={titleUserName === 'GitHub Username' ? 'TBWrapper__content_gitHubUserName_inputCorrect' : 'TBWrapper__content_gitHubUserName_inputIncorrect'}
                            type='text'
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            placeholder='@yourusername'
                        />
                    </div>

                    <button className='TBWrapper__content_btn' onClick={generateTicket}>
                        <p>Generate My Ticket</p>
                    </button>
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
