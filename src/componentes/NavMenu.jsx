import logo from '../assets/ChatGPT Image 4 de out. de 2025, 09_40_38.png'

export default function NavMenu() {
  return (
    <div className='bg-[#EAF6F6] mb-2'>
        <div className='flex justify-center'>
            <img src={logo} alt="logo belleza estética" className='w-[25em]' />
            </div>
        <nav className="md:flex hidden justify-center">
            <div className="">
                <ul className="flex text-[#6EC1E4] font-bold text-[1.2em]">
                    <li className="p-1 pl-4 pr-4  m-4 mr-10 ml-10  cursor-pointer hover:bg-[#6EC1E4] hover:text-[white] duration-500">
                        Home
                    </li>
                    <li className="p-1 pl-4 pr-4 m-4  mr-10 ml-10  cursor-pointer hover:bg-[#6EC1E4] hover:text-[white] duration-500">
                        Sobre a Clínica
                    </li>
                    <li className="p-1 pl-4 pr-4 m-4  mr-10 ml-10  cursor-pointer hover:bg-[#6EC1E4] hover:text-[white] duration-500">
                        Serviços
                    </li>
                    <li className="p-1 pl-4 pr-4 m-4  mr-10 ml-10  cursor-pointer hover:bg-[#6EC1E4] hover:text-[white] duration-500">
                        Contate-nos
                    </li>
                </ul>
            </div>
        </nav>
    </div>
  )
}
