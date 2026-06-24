import { Store } from "lucide-react";
function Footer() {
    return (
        <div>
            <div className="h-[225px] w-full bg-[#101c1c] flex justify-evenly items-center gap-10">
                <div className="flex gap-2 flex-col">
                    <div className="flex text-white gap-2">
                        <Store />
                        <div className="text-xl font-bold">Clause</div>
                    </div>
                    <div className="text-white">Hello@clause.com</div>
                    <div className="text-white">Phone: 888888</div>
                </div>

                <div className="flex gap-2 flex-col">
                    <div className="text-white">Solution</div>
                    <div className="text-white">Open AI</div>
                    <div className="text-white">Security</div>
                    <div className="text-white">Techonology</div>
                </div>
                <div className="flex gap-2 flex-col">
                    <div className="text-white">Company</div>
                    <div className="text-white">About</div>
                    <div className="text-white">Careers</div>
                </div>
                <div className="flex gap-2 flex-col">
                    <div className="text-white">Resources</div>
                    <div className="text-white">Blog</div>
                    <div className="text-white">Help Center</div>
                    <div className="text-white">Contact Us</div>
                </div>
            </div>
        </div>
    );
}

export default Footer;