import { use } from 'react'

const MessageComponent = ({ messagePromise}) => {
  const message = use(messagePromise)
  return <p className='success-message'>{message}</p> 
} 




export default MessageComponent