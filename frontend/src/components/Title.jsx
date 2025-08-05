import React from 'react'

const Title = ({title1, title2}) => {
  return (
    <div className='inline-flex gap-2 items-center'>
      <p className='text-brand-400 md:text-xl lg:text-2xl '>{title1} <span className='text-brand-500 font-medium'>{title2}</span></p>
      <p className='w-8 sm:w-12 h-[1px] sm:h-[2px] bg-brand-500'></p>
    </div>
  )
}

export default Title
