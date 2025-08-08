import React from 'react'

const ShoeCard = ({imgUrl,changeBigShowImage, bigShoeImage}) => {
const handleClick=()=>{
    if(bigShoeImage!==imgUrl.bigShoe){
        changeBigShowImage(imgUrl.bigShoe)

    }
}
  return (
    <div className={`border-2 rounded-xl 
    ${bigShoeImage===imgUrl.bigShoe?"border-red-500":"border-transparent"} 
    cursor-pointer max-sm:flex-1`}
    onClick={handleClick}
    >

   <div className='flex justify-center items-center  bg-[#c6c6c7]
    bg-center
   bg-cover sm:w-40 sm:h-40 rounded-xl max-sm:p-4'>
    <img src={imgUrl.thumbnail}
        alt='show collections '
        width={127}
        height={103}
        className='object-contain '
    />
   </div>
   </div>
  )
}

export default ShoeCard