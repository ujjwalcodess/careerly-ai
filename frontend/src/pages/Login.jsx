import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Login() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      <Navbar />
      <main className="flex-1 px-6 py-20 text-center">
        <h1 className="text-4xl font-bold">Log In</h1>
        <p className="mt-4 text-slate-400">The login form will be added in a later week.</p>
      </main>
      <Footer />
    </div>
  )
}

export default Login
