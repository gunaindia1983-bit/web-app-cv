import React, { useRef } from 'react'
import emailjs from '@emailjs/browser';
import './Contact.css'

const Contact = () => {

    const form = useRef();

    const emailSubmit = (e) => {
        e.preventDefault();



        emailjs.sendForm('service_es3o3ik', 'template_5tp3wzh', form.current,
            'afaB9rJQQyF28sDl0')
            .then((result) => {
                alert('Email sent successfully!');



            },
                (error) => {
                    console.log('Failed to send:', error.text);
                }

            )

    
        event.target.reset();



    }


    return (
        <div className="contact-container" id="contact-me">
            <div className='contact-label'>CONTACT ME</div>
            <div className="contact-input">
                <form ref={form} onSubmit={emailSubmit}>
                    <p>Name</p>
                    <input type="text" name='Name' required />
                    <p>Email</p>
                    <input type="text" name='Email' required />
                    <p>Message</p>
                    <textarea type="text" name='Message' required />
                    <button type='submit'>Submit</button>
                </form>

            </div>


        </div>
    )
}

export default Contact;


// const form = useRef();

//   const sendEmail = (e) => {
//     e.preventDefault();

//     emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, {
//         publicKey: 'YOUR_PUBLIC_KEY',
//       })
//       .then(() => {
//         alert('Email sent successfully!');
//       }, (error) => {
//         console.log('Failed to send:', error.text);
//       });
//   };