// import '../index.css'
import { useRef } from "react"
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);
import Header from "../components/header"



function Home() {
    const container = useRef()
    const hero = useRef()

    useGSAP(() =>{
        gsap.from('.hero', {
            duration:2, 
            opacity:0, 
            y:'100%'
        })
    }, {scope:container})

    return (
        <div className="container" ref={container}>
            <Header />

            <section ref={hero} className="hero flex justify-between items-center pl-[8%] min-h-[85vh] max-sm:flex-col-reverse max-sm:min-h-[70vh] max-sm:mt-8">
                <div className="max-sm:pr-[8%]">
                    <div 
                    className="flex gap-3 mb-3">
                        <div 
                         className="bg-[hsl(230,29%,20%)] px-2 rounded-full text-white uppercase text-[12px] flex justify-center items-center  font-semibold">New</div>
                        <p
                        className="text-[hsl(230,29%,20%,.6)] tracking-widest"> Monograph Dashboard</p>
                    </div>

                    <h1 
                    className="text-7xl mb-4 uppercase text-[hsl(230,29%,20%)] max-sm:text-4xl">Powerful insights into your team</h1>
                    <p className="text-[hsl(230,29%,20%,.6)] ">Project planning and time tracking  <br/> for agile teams</p>

                    <div 
                    className="flex gap-3 mt-4">
                        <button className="bg-[hsl(0,100%,68%)] p-2 rounded-lg text-white font-medium uppercase cursor-pointer"
                        >Schedule a demo</button>
                        <button className=" p-2 rounded-lg text-[hsl(230,29%,20%,.6)] font-medium uppercase cursor-pointer shadow-xl bg-transparent shadow-[hsl(207,33%,95%)]">to see a live preview</button>
                    </div>
                </div>

                <div>
                    <img src="/assets/images/illustration-devices.svg" alt="" 
                    />
                </div>
            </section>

        </div>
    )
}

export default Home