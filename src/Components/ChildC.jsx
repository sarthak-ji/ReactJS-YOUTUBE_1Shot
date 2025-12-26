// import React from 'react'
// import { useContext } from 'react'
// import { UserContext } from '../App'

// const ChildC = () => {
//     const user = useContext(UserContext)
//   return (
//     <div className='text-black font-semibold'>
//         Data: {user.name}
//     </div>
//   )
// }

// export default ChildC



// toggle (darkMode / lightMode)
import React, { useContext } from 'react'
import { ThemeContext } from '../App'

const ChildC = () => {
  const {theme, setTheme} = useContext(ThemeContext)
  const toggleClick = () => {
      if(theme === 'light'){
        setTheme('dark')
      } else {
        setTheme('light')
      }
  }
  return (
    <div>
        <button onClick={toggleClick} className='text-xs rounded-md'>
            Change theme
        </button>
    </div>
  )
}

export default ChildC
