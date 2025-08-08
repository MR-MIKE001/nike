import React from 'react'
import { offer } from '../assets/images'
import Button from '../components/Button'
import { arrowRight } from '../assets/icons'

const SpecialOffers = () => {
  return (
    <section className='flex justify-around 
    items-center max-xl:flex-col-reverse gap-10
    '>
      <div className='flex-1 '>
          <img src={offer}  width={773}
            height={687}
            className='object-contain w-full'
          />
      </div>
      <div className='flex flex-1 flex-col '>
          
    <h2 className='mt-10 font-palanquin text-4xl capitalize  font-bold 
    lg:max-w-lg'>
     <span className='text-red-500 inline-block
      mt-3 '>Special</span> Offer
    </h2>
    <p className='mt-4 lg:max-w-lg font-montserrat text-slate-gray text-lg leading-7 '>
     Embark on a shopping journey that redefines your experience 
     with unbeatable deals, from premier selections to incredible savings
     , we offer unparallel value that sets us apart.
    </p>
    
    <p className='mt-6 lg:max-w-lg 
   font-montserrat text-slate-gray text-lg leading-7
  '>Navigate a realmof possibilities designed to fulfill
  your unique desires, surpassing the loftiest expectations,
  your journey with us is nothing short of exceptional. </p>
    <div className='mt-11 flex flex-wrap gap-4  '>
        <Button label="Shop now " iconURL={arrowRight}
         />
        <Button label="Learn more " 
        background="bg-white"
        border="border-slate-gray rounded-xl"
        color="text-slate-gray"
         />
          </div>
    </div>
    </section>
  )
}

export default SpecialOffers