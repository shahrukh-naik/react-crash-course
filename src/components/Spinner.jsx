import React from 'react'
import { ClipLoader } from 'react-spinners'

const Spinner = ({loading}) => {
    const cssOverride = {
        display: 'block',
        margin:'100px auto'
    }
  return (
    <ClipLoader 
        color='#4338'
        loading={loading}
        cssOverride={cssOverride}
        size={150}
    />
  )
}

export default Spinner