import { SignUp } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className='flex justify-center items-center bg-gray-400  min-h-screen'>
        <SignUp />
    </div>
  )
}