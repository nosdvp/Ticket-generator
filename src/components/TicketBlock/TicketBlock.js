import './TicketBlock.css';
import titleImg from '../../images/logo-mark.svg'
import { useState } from 'react';
import inform from '../../images/icon-info.svg'
import iconDownload from '../../images/icon-upload.svg'
import ticket from '../../images/pattern-ticket.svg';

function TicketBlock() {

    const [stepTicket, setStepTicket] = useState('Enter data')

    const [titleDownload, setTitleDownload] = useState('Unpload Avatar')

    const [avatar, setAvatar] = useState(null)

    const [titleName, setTitleName] = useState('Full Name')
    const [name, setName] = useState('')

    const [titleEmail, setTitleEmail] = useState('Email Address')
    const [email, setEmail] = useState('')

    const [titleUserName, setTitleUserName] = useState('GitHub Username')
    const [userName, setUserName] = useState('')

    const [ticketNumber, setTicketNumber] = useState('') 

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

        if(name !== '' && email !== '' && userName !== ''){
            setStepTicket('Print ticket')
        }

        let numbers = '1234567890'
        let length = 5
        let getCount = ''
        for(let i = 0; i < length; i++){
            let getNumber = Math.floor(Math.random() * numbers.length)
            getCount += numbers[getNumber]
        }
        setTicketNumber(getCount)
    }

    const avatarUpload = (e) => {
        const file = e.target.files[0];
        if(file){
            const reader = new FileReader();
            reader.onload = (e) => setAvatar(e.target.result);
            reader.readAsDataURL(file);
        }
    };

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
                    <div className='TBWrapper__content_position'>
                        <div className='TBWrapper__content_position_download'>
                            <p className='TBWrapper__content_position_download_title'>{titleDownload}</p>
                            <label className='TBWrapper__content_position_download_download'>
                                <input
                                    type="file"
                                    accept="image/png, image/jpeg"
                                    onChange={avatarUpload}
                                />
                                <div className='TBWrapper__content_position_download_download_boxForIMG'>
                                    <img src={iconDownload}></img>
                                </div>
                                {avatar === null ? <p>Drag ad drop or click to upload</p> : <p>Avatar success dowload</p>}
                            </label>
                            <div className='TBWrapper__content_position_download_subtitle'>
                                <img src={inform}/>
                                <p>Upload your photo (JPG or PNG, max size: 500KB)</p>
                            </div>
                        </div>
                    </div>

                    <div>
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
                    </div>

                    
                </div>
                <div className='TBWrapper__boxbtn'>
                    <button className='TBWrapper__boxbtn_btn' onClick={generateTicket}>
                        <p>Generate My Ticket</p>
                    </button>
                </div>
            </>
        ) : stepTicket === 'Print ticket' ? (
            <>
                <h1 className='TBWrapper__titelFirstSTR'>Congrats, <span>{name}</span>!</h1>
                <h1 className='TBWrapper__titelSecondSTR'>Your ticket is ready.</h1>

                <p>We've emailed your ticket to</p>
                <p><span>{email}</span> and will send updates in</p>
                <p>the run up to the event.</p>

                <div className="TBWrapper__ticketBlock">
                        <img src={ticket} alt="ticket" className="ticket-background" />
                        <div className='TBWrapper__ticketBlock_left'>
                            <div className="ticket-header">
                                <img src={titleImg} alt="logo" />
                                <span>Coding Conf</span>
                            </div>
                            <div className="ticket-date">
                                <p>Jan 31, 2027 / Austin, TX</p>
                            </div>
                            <div className="ticket-user">
                                <div className="ticket-avatar">
                                    <img src={avatar}></img>
                                </div>
                                <div className="ticket-user-info">
                                    <h3>{name}</h3>
                                    <p>@{userName}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className='TBWrapper__ticketBlock_right'>
                            <p>#{ticketNumber}</p>
                        </div>
                    </div>
            </>
        ) : null}
    </div>
  );
}

export default TicketBlock;
