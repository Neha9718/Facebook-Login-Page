import React from 'react'

const Button = ({ name , color,  onClick }) => {
   const baseStyle= "flex items-center justify-center gap-2  text-white py-3 rounded-lg font-semibold "
   const colorStyles = color ===  "blue" ? "bg-blue-600 hover:bg-blue-600": "bg-lime-500 hover:lime-600"
   const sizeStyles = color === 'blue' ? 'w-full py-3 text-lg' : 'w-3/5 py-3 text-sm mx-auto'

   return (
    <>
        <button onClick={onClick}  className={`${baseStyle} ${colorStyles} ${sizeStyles} `} >{name}</button>
    </>
  )
}

export default Button
