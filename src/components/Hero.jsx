function Hero() {
    return (
        <>
            <div className="flex flex-col gap-6 p-10 justify-center items-center">
                <div className= "text-[#1a6b5c] py-2 px-4 border border-[#1a6b5c] rounded-3xl">create for fast</div>
                <div className="text-6xl text-bold text-[#1a6b5c]">One tool to manage your</div>
                <div className="text-6xl font-light italic text-[#1a6b5c]">contracts and teams</div>
                <div className="text-lg text-center">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facilis assumenda quibusdam eveniet corporis saepe mollitia veritatis</div>
                <div div className="flex gap-4">
                    <button className="bg-[#014837] text-white shadow-2xl p-4 rounded-xl border">Sign Up for Free</button>
                    <button className="bg-white text-[#014837] border border-[#000000] p-4 rounded-xl">Get a Demo</button>
                </div>
            </div>
        </>
    );
}

export default Hero;