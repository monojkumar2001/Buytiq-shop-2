import React from 'react'
import { FaCircleCheck } from 'react-icons/fa6'

const MessagePopop = ({message}) => {
  return (
    <>
    <div className="message-popop">
        <span><FaCircleCheck /></span>
        <p>{message}</p>
    </div>
    </>
  )
}

export default MessagePopop