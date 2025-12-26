import { NavLink } from 'react-router-dom';

const Nav = () => {
    return (
        <nav className='flex justify-center gap-4 mb-3 mt-8'>
            <NavLink 
                className={({isActive}) => isActive ? "text-blue-500" : "text-gray-700"}
                to="/"
            >
                Home
            </NavLink>

            <NavLink 
                className={({isActive}) => isActive ? "text-blue-500" : "text-gray-700"}
                to="/about"
            >
                About
            </NavLink>
            
            <NavLink 
                className={({isActive}) => isActive ? "text-blue-500" : "text-gray-700"}
                to="/dashboard"
            >
                Dashboard
            </NavLink>
            
            
        </nav>
    )
}

export default Nav


// or..............................
// import { NavLink } from 'react-router-dom';

// const Nav = () => {
//     return (
//         <nav className='flex justify-center gap-4 mb-3 mt-8'>
//             <NavLink 
//             style = {(e) => {
//                     return {
//                         color: e.isActive ? "tomato" : "",
//                         fontWeight: e.isActive ? "bold" : ""
//                     };
//                 }}
//                 to = "/"
//             >
//                 Home
//             </NavLink>

//             <NavLink 
//             style = {(e) => {
//                     return {
//                         color: e.isActive ? "tomato" : "",
//                         fontWeight: e.isActive ? "bold" : ""
//                     };
//                 }}
//                 to = "/user"
//             >
//                 User
//             </NavLink>

//             <NavLink 
//             style = {(e) => {
//                     return {
//                         color: e.isActive ? "Tomato" : "",
//                         fontWeight: e.isActive ? "bold" : ""
//                     };
//                 }}
//                 to = "/about"
//             >
//                 About
//             </NavLink>
//         </nav>
//     )
// }

// export default Nav
