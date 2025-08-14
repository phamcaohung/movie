import { Disclosure } from "@headlessui/react"
import { useState } from "react"
import { Link } from "react-router-dom"


const NavBar = () => {
    const [navigation, setNavigation] = useState([
        { name: 'Home', path: "/" },
        { name: 'List Movies', path: "/list-movies" },
        { name: 'Create Movie', path: "/create-movie" },
    ])

    const handleClick = (name) => {
        setNavigation((prev) =>
            prev.map(item => ({
                ...item,
                current: item.name === name
            }))
        )
    }

    return (
        <Disclosure as="nav" className="bg-gray-800">
            <div className="mx-auto max-w-7xl px-2 py-5">
                <div className="relative flex h-16 items-center justify-between">
                    <div className="flex flex-1 items-center justify-center">
                        <div className="flex space-x-4">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className='text-gray-300 hover:bg-gray-700 hover:text-white rounded-md px-3 py-2 font-bold text-4xl'
                                    onClick={() => handleClick(item.name)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Disclosure>
    )
}

export default NavBar