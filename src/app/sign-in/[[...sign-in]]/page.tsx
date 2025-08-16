import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold">Welcome to the Sign In Page</h1>
      <p className="text-gray-600">Please sign in to continue.</p>
      

  <SignIn />
    </div>

)
}