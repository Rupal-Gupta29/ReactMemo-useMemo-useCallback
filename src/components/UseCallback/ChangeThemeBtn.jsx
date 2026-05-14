import React from 'react'

const ChangeThemeBtn = ({handleChangeTheme}) => {
  return (
    <button onClick={()=>handleChangeTheme()}>Change Theme</button>
  )
}

export default ChangeThemeBtn