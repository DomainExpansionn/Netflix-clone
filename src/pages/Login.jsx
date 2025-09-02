import React, { useState } from 'react'
import logo from "../assets/logo.png"

const Login = () => {
    const[signState, setSignState] = useState("Sign In");



  return (
    <div className=' h-[100vh] bg-[linear-gradient(#0000007e,#0000007e),url(/background_banner.jpg)] bg-cover bg-center overflow-auto px-[8%] py-[20px] '>
      <img src={logo} alt="" className='login-logo w-[150px] ' />
      <div className="login-form w-full max-w-[450px] bg-black/75 rounded p-[60px] m-auto ">
        <h1 className=' text-[32px] font-medium mb-[28px] '> {signState} </h1>
        <form >
            {
                signState === 'Sign Up' ? <input className=' w-full h-[50px] bg-[#333] text-white my-3 mx-0 border-none outline-none rounded py-4 px-5 text-[16px] font-medium placeholder:text-[16px] placeholder:font-medium ' type="text" placeholder='Your Name' /> : <></>
            }
            
            <input className=' w-full h-[50px] bg-[#333] text-white my-3 mx-0 border-none outline-none rounded py-4 px-5 text-[16px] font-medium placeholder:text-[16px] placeholder:font-medium' type="email" placeholder='E-mail' />
            <input className=' w-full h-[50px] bg-[#333] text-white my-3 mx-0 border-none outline-none rounded py-4 px-5 text-[16px] font-medium placeholder:text-[16px] placeholder:font-medium' type="password" placeholder='Password' />
            <button className='w-full border-none outline-none p-4 text-white bg-[#e50914]  rounded text-[16px] font-medium mt-5 cursor-pointer'> {signState} </button>
            <div className='form-help flex items-center justify-between text-[#b3b3b3] text-[13px] mt-2 '>
                <div className="remember flex items-center gap-[5px]">
                    <input type="checkbox" className='w-[18px] h-[18px] ' />
                    <label htmlFor="">Remember Me</label>
                </div>
                <p>Need Help?</p>
            </div>
        </form>
        <div className="form-switch mt-10 text-[#737373]  ">
            {
                signState==='Sign In'?<p>New to Netflix? <span onClick={ ()=>{setSignState("Sign Up") } } className=' ml-[6px] text-white font-medium cursor-pointer ' >Sign Up Now</span> </p> : <p>Already have an account? <span onClick={ ()=>{setSignState("Sign In") } } className=' ml-[6px] text-white font-medium cursor-pointer '>Sign In Now</span> </p>
            }
            
            
        </div>
      </div>
    </div>
  )
}

export default Login
