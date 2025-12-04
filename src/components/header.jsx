import { useState } from "react"
import { GoDotFill } from "react-icons/go"
import { IoMenu } from "react-icons/io5"
import { RxCross1 } from "react-icons/rx"


function Header(){
    const [open, setopen] = useState(false)
    return(
        <div className="container">
            <nav 
            className="flex justify-between items-center px-[8%] py-4">
                <div>
                    <img src="/assets/images/logo.svg" alt="" />
                </div>

                <div 
                className={`flex items-center gap-4 max-sm:flex-col max-sm:fixed max-sm:top-0 max-sm:w-[80%] max-sm:bg-white max-sm:mx-auto max-sm:rounded-lg max:sm-mt-25   max-sm:shadow-lg max-sm:py-5 max-sm:transition-all max-sm:duration-1200 max-sm:ease-in-out
                ${open ? 'max-sm:right-0' : 'max-sm:-right-full' }
                ${open ? 'max-sm:left-0' : 'max-sm:-right-full'}`}>
                    <a href="" 
                    className="text-[hsl(230,29%,20%)] font-medium uppercase max-sm:font-semibold">Product</a>
                    <a href=""
                     className="text-[hsl(230,29%,20%)] font-medium uppercase max-sm:font-semibold">Features</a>
                    <a href=""
                     className="text-[hsl(230,29%,20%)] font-medium uppercase max-sm:font-semibold">Pricing</a>

                    <p className="max-sm:hidden">
                        <GoDotFill className="text-[hsl(230,29%,20%,.6)]"/>
                    </p>
                     
                    <button 
                    className="text-[hsl(230,29%,20%,.6)] uppercase font-medium cursor-pointer max-sm:font-semibold max-sm:w-full max-sm:pt-6 max-sm:border-t-2 max-sm:border-[hsl(230,29%,20%,.1)]">Login</button>
                </div>

                <button className="hidden max-sm:inline-block text-2xl"
                onClick={() => setopen(prev => !prev)}>
                    {open ? <RxCross1 /> : <IoMenu/>}
                </button>
            </nav>
        </div>
    )
}

export default Header