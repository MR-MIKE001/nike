import React from 'react'
import { star } from '../assets/icons'

const ReviewsCard = ({imgURL,customerName,rating,feedback}) => {
  return (
    <div className='flex justify-center items-center flex-col 
    '>
    <img 
        src={imgURL}
        alt={customerName}
        className='rounded-full object-cover size-[120px]
        '
    />
    <p className='mt-6 max-w-sm text-center
    font-montserrat text-slate-gray text-lg leading-7
    '>{feedback}</p>
    <div className='mt-3 flex justify-center items-center
    gap-2 '>
        <img 
            src={star}
            alt="rating"
            sizes={24}
            className='object-contain m-0'
        />
        <p className='text-xl font-montserrat text-slate-gray
        '>{rating}</p>
    </div>
    <h3 className='mt-1 font-palanquin text-3xl text-center font-bold
    '>{customerName}</h3>
    </div>
  )
}

export default ReviewsCard