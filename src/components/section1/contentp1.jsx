import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './Rightcontent'

export const Contentp1 = (props) => {
  return (
    <div className=' pb-16 pt-6 px-10 h-[90vh] flex items-center gap-10'>
     <Leftcontent/>
     <Rightcontent user={props.user}/>

    </div>
  )
}

export default Contentp1