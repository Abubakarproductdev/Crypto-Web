import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({id,rank, name, image, price, change, marketCap, coinSymbol}) => {
  return (
      <Link to={`/chart/${coinSymbol}/${id}`}
       className="card h-10 w-full justify-between items-center hover:scale-105 cursor-pointer mt-2  flex">
        <div className='w-20 ml-[-20px] '>
                <p className=''>{rank}</p></div>
                <div className="names w-50 ml-[-50px]  flex items-center gap-2">
                    <img className='h-5 w-5 rounded-2xl' src={ image}  alt="" />
                <p className=''>{name}</p></div>
                <div className='w-20  ml-[-140px]'>
                 <p className=''> ${price}</p></div>
                 <div className='w-20 '>
                 <p className={change >= 0 ? "text-green-400" : "text-red-400"}>{change}</p></div>
                 <div className='w-20 mr-[30px]'>
                 <p className=''>{marketCap}</p></div>

                
            </Link>

  )
}

export default Card
