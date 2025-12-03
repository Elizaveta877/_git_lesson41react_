
import React, { Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import MessageComponent from './components/MessageComponent' 


const fetchMessage = () => {
  return new Promise((resolve, reject) => {
    const delay = 1000
    const shouldFail = Math.random() < 0.5

    setTimeout(() => {
      if (shouldFail) {
        
        reject(new Error('Failed to fetch message'))
      } else {
        resolve('Hello, world! Data is loaded.')
      }
    }, delay)
  })
}


const messagePromise = fetchMessage()

const App = () => (
  
  <ErrorBoundary fallback={<div className='error-fallback'>Something went wrong!</div>}>
   
    <Suspense fallback={<div className='loading-fallback'>Loading...</div>}>
     
      <MessageComponent messagePromise={messagePromise} />
    </Suspense>
  </ErrorBoundary>
)

export default App