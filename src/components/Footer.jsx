import React from 'react'
import heartImg from '../assets/heart.png';

const Footer = () => {
    return (
        <div className='flex items-center justify-between fixed bottom-0 w-full h-12 bg-slate-600 px-20'>
            <div className="heading font-bold text-3xl text-green-500">
                <h1>Passowrd Manager</h1>
            </div>
            <div className="message">
                <h2 className='flex gap-2 text-white font-bold text-lg'>Created with <img className='w-6 h-6' src={heartImg} alt="" /> by Basit</h2>
            </div>
        </div>
    )
}

export default Footer
