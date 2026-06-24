import { Store } from "lucide-react";
function Navbar() {
    return (
        <>
            <div className="flex justify-between p-5">
                <div className="flex items-center justify-center gap-10 p-2">
                    <div className="flex justify-center items-center gap-2">
                        <Store />
                        <div className="text-xl font-bold">Clause</div>
                    </div>
                    <div className="flex gap-4">
                        <div>Solutions</div>
                        <div>Customers</div>
                        <div>Pricing</div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button className= " bg-[#034538] px-4 py-2 cursor-pointer text-white rounded-xl">Log In</button>
                    <button className="bg-[#034538] px-4 py-2 text-white rounded-2xl">Sign Up</button>
                </div>
            </div>
        </>
    );
}


export default Navbar;