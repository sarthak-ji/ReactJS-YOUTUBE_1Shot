// // function App(){
// //   return (
// //     <div>
// //       <h1>Hey bro!</h1>
// //       <h2>Let's learn React.js</h2>
// //     </div>
// //   )
// // }



// // export default App


// // import React from 'react';

// // const App = ()=>{
// //   const name = "Sarthak"
// //   const age = 22
// //   return (
// //     <div>
// //       <h3>Hello {name}, You are {age} years old!</h3>
// //     </div>
// //   )
// // } 

// // export default App

// ......................................``````````````````````````````````````

// // // Learn function calling...(Use of Hooks -> {useState})
// // import React, { useState } from 'react';

// // const App = () => {

// //   const [user, setUser] = useState("Sarthak")

// //   const changeUser = () => {
// //     setUser("Aryan")
// //   }  

// //   return (
// //     <div>
// //       <h2>Username is {user}.</h2>
// //       <button onClick={changeUser}>Update</button>
// //     </div>
// //   )
// // }

// // export default App


// // // Increment/Decrement of a number (code)
// // import React, { useState } from 'react'

// // const App = () => {

// //   const [a, setA] = useState(2)

// //   let increase = () => {
// //     setA(a + 2)
// //   }

// //   let decrease = () => {
// //     setA(a - 2)
// //   }

// //   return (
// //     <div>
// //       <h2>The number is {a}.</h2>
// //       <button onClick={increase}>
// //         Increment
// //       </button>
// //       <button onClick={decrease}>
// //         Decrement
// //       </button>
// //     </div>
// //   )
// // }

// // export default App


// Use of useState (FRONTEND DOMINATION)
// import React, { useState } from 'react'
// function App(){
//     const [Val, setVal] = useState(10);
//     let pUpdatedVal = (prev)=>(prev+10);
//     let nUpdatedVal = (prev)=>(prev-10);
//     return(
//         <div className='flex items-center justify-center flex-col h-44 w-56 rounded-lg box bg-slate-500'>
//             <h2 className='text-red-500 text-3xl font-semibold'>{Val}</h2>
//             <div className='flex gap-4 mt-10'>
//                 <button onClick={()=>setVal(pUpdatedVal)} className='bg-blue-400 text-sm pr-3 pl-3'>Increase</button>
//                 <button onClick={()=>setVal(nUpdatedVal)} className='bg-blue-400 text-sm pr-3 pl-3'>Decrease</button>
//             </div>
//         </div>
//     );
// }

// export default App;


//Change (true/false)
// import React, { useState } from 'react'

// const App = () => {

//     const [Val, setVal] = useState(false);

//   return (
//     <div>
//         <h3 className='text-red-500 text-3xl font-semibold'>{Val.toString()}</h3>
//         <button onClick={()=>setVal(!Val)} className='bg-blue-400 text-sm pr-3 pl-3'>Change</button>
//     </div>
//   )
// }

// export default App


// Another Change...(useState!)
// import React, { useState } from 'react'

// const App = () => {
//     const [Val, setVal] = useState({name: "Sarthak", answer: "false"});


//   return (
//     <div>
//         <h3 className='text-red-500 text-3xl font-semibold'>{Val.name}</h3>
//         <h4 className='text-green-500 text-3xl font-semibold'>{Val.answer.toString()}</h4>
//         <button onClick={()=>setVal({...Val, answer: !Val.answer})} className='bg-purple-800 text-sm pr-3 pl-3'>Change</button>
//     </div>
//   )
// }

// export default App




// // Adding CSS styling in React Code (using TailWind!)


// // Form Handling...
// import React from 'react'

// const App = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default App



// Creating Components...
// import React from 'react'
// import Navbar from './Components/Navbar';
// import Footer from './Components/Footer';

// const App = () => {
//   return (
//     <div>
//       <Navbar />
//       <Footer />
//     </div>
//   )
// }

// export default App


// Props & props drilling...
// import React from 'react'
// import Card from './Components/Card'

// const App = () => {

//     const users = [
//         {
//           "name": "Priya Sharma",
//           "age": 32,
//           "city": "Mumbai",
//           "occupation": "Software Engineer",
//           "profile_photo": "https://example.com/priya_sharma.jpg"
//         },
//         {
//           "name": "Amit Patel",
//           "age": 45,
//           "city": "Ahmedabad",
//           "occupation": "Business Owner",
//           "profile_photo": "https://example.com/amit_patel.png"
//         },
//         {
//           "name": "Sneha Verma",
//           "age": 26,
//           "city": "Bangalore",
//           "occupation": "Marketing Analyst",
//           "profile_photo": "https://example.com/sneha_verma.jpeg"
//         },
//         {
//           "name": "Rajesh Kumar",
//           "age": 58,
//           "city": "Kolkata",
//           "occupation": "Retired Teacher",
//           "profile_photo": "https://example.com/rajesh_kumar.gif"
//         },
//         {
//           "name": "Kavita Singh",
//           "age": 29,
//           "city": "Delhi",
//           "occupation": "Graphic Designer",
//           "profile_photo": "https://example.com/kavita_singh.svg"
//         }
//       ];

//   return (
//     <div>
//       <div className='p-10'>
//         {users.map(function(elem,idx){
//             return <Card key={idx} username={elem.name} age={elem.age} city={elem.city} occupation={elem.occupation} photo={elem.profile_photo} />
//         })}
//       </div>
//     </div>
//   );
// }

// export default App



// import React from 'react'
// import Ex from './Components/Ex'
// import Ex2 from './Components/Ex2'

// const App = () => {
//   return (
//     <div className='text-3xl absolute top-0'>
//       <Ex name="Sarthak"/>
//       <Ex2 user="Aryan" />
//     </div>
//   )
// }

// export default App


// Props & props drilling (FRONTEND DOMINATION)
// import React from 'react'
// import Btns from './Components/Btns'

// const App = () => {
//   return (
//     <div className='flex'>
//       <Btns text = "Download" color = " bg-green-400" />
//       <Btns text = "Know More" color = "bg-blue-400" />
//     </div>
//   )
// }

// export default App


//props drilling + Event Handling!
// import Pd_eh from './Components/Pd_eh'
// import React, { useState } from 'react'

// const App = () => {
//     let raw = [
//         {
//         image:"https://preview.redd.it/teens-what-is-your-opinion-on-samay-raina-considering-his-v0-25a79wstwjhe1.jpg?width=640&crop=smart&auto=webp&s=9629e517670d1eaaa875f67838ec0e8a935a515e",
//         name:"Samay Raina",
//         profession:"Comedian",
//         friends: false
//         },

//         {
//         image:"https://www.irishtimes.com/resizer/v2/3MS3PYEKJI2N533Z3ZG6VJ2RKU.jpg?auth=ed5a96fa93094531cc4a7b11790b56553c48b6e2b3527cfc782796d8fdc28b99&smart=true&width=1600&height=1200",
//         name:"Harry Potter",
//         profession:"Auror",
//         friends: false
//         },

//         {
//         image:"https://images.bhaskarassets.com/web2images/521/2021/10/09/vidhyut1586160318_1633782043.jpg",
//         name:"Vidyut Jamwal",
//         profession:"Actor",
//         friends: false
//         },

//         {
//         image:"https://www.thestatesman.com/wp-content/uploads/2024/02/shraddha-kapoor-time-travel.jpg",
//         name:"Shradha Kapoor",
//         profession:"Actress",
//         friends: false
//         }
//     ];

//     const [data, setData] = useState(raw);
//     const handleClick = (changingIndex)=>{
//         setData((prev)=>{
//             return prev.map((item, index)=>{
//                 if(index === changingIndex) return {...item, friends: !item.friends};
//                 return item;
//             })
//         })
//     }

//   return (
//     <div className='flex gap-x-4'>
//         {data.map((elem,index)=>{
//             return <Pd_eh key={index} values = {elem} handleClick = {handleClick} image = {elem.image} name = {elem.name} profession = {elem.profession}/>
//         })}
//     </div>
//   )
// }

// export default App



// card component exercise...
// import React from 'react'
// import Amazon_basics from './Components/Amazon_basics'

// const data = [
  
//   {image: "data:image/jpeg;base64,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", 
//   name: "Amazon Basics",
//   InStock: true,
//   description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas repudiandae aliquam voluptas?"},

//   {image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXQVHP4SpN3kC4z5iH7ZWJFj9QqxLMQef2_Q&s", 
//   name: "iProducts", 
//   InStock: true,
//   description: "Lorem ipsum dolor sit amet consectetur adipisicing elit"},

//   {image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS53DTsn_pYwfpuO7Hd76lNSBqKxCMzJefcnQ&s", 
//   name: "Google Pixel", 
//   InStock: false,
//   description: "Quas repudiandae aliquam voluptas?"}

// ]

// const App = () => {
//   return (
//     <div className='h-screen w-screen flex items-center justify-center gap-8 bg-slate-200'>
//       {data.map((elem, index)=>(
//         <div key = {index} className='shadow-xl'>
//           <div className='w-44 bg-white rounded-md border-2'>
//               <img className='rounded-t-md' src={elem.image} alt="image" />
//               <h4 className='text-black font-semibold font-sans pt-2 pl-2'>{elem.name}</h4>
//               <p className='text-black text-xs pt-2 pl-2'>{elem.description}</p>
//               <div className='ml-2 mb-3 mt-4'>
//                   <button className={`text-xs ${elem.InStock ? 'bg-blue-600' : 'bg-red-500'} pl-6 pr-6 mb-3 rounded-lg`}>
//                       {elem.InStock ? "In Stock" : "Out of Stock"}
//                   </button>
//               </div>
//           </div>
//     </div>
//       ))}
//     </div>
//   )
// }

// export default App


// Music cards...
// import Nav_Music from './Components/Nav_Music'
// import Music_card from './Components/Music_card'
// import React, { useState } from 'react'

// const App = () => {

//     const raw = [
//         {image: "https://i.scdn.co/image/ab67616d0000b2732e44757f6ea4eb34d2a0d42f",
//         name: "Raabta",
//         singer: "Arijit Singh",
//         added: false
//         },

//         {image: "https://i1.sndcdn.com/artworks-GcfPSyEk854Tog9W-Ab39gw-t500x500.jpg",
//         name: "Baarishein",
//         singer: "Anuv Jain",
//         added: false
//         },

//         {image: "https://i.scdn.co/image/ab67616d0000b273490b544e5b5174dee355b30a",
//         name: "Shutdown",
//         singer: "Seedhe Maut",
//         added: false
//         },

//         {image: "https://media.lyricsmint.com/photos/1469/cocktail-11_cover.jpg",
//         name: "Yaariyaan",
//         singer: "Mohan Kannan, Pritam",
//         added: false
//         },

//         {image: "https://images.genius.com/88acf10bc6a590d85db9d902074f2315.1000x1000x1.webp",
//         name: "Millionaire",
//         singer: "Yo Yo Honey Singh",
//         added: false
//         },

//         {image: "https://i.scdn.co/image/ab67616d00001e02e211a32490d19aa970956a7d",
//         name: "Tum Saath Ho",
//         singer: "Arijit Singh",
//         added: false
//         },

//         {image: "https://resources.tidal.com/images/634199e0/515c/4dbf/b5c3/3e37f2d9d167/750x750.jpg",
//         name: "11k",
//         singer: "Seedhe Maut",
//         added: false
//         }
//     ]

//     const [data, setData] = useState(raw)
//     const handleClick = (changingIndex)=>{
//         setData((prev)=>{
//             return prev.map((item, idx)=>{
//                 if(changingIndex === idx) 
//                     return{... item, added: !item.added}
//             })
//         })
//     }
    
//   return (
//     <>
//         <div>
//             <Nav_Music/>
//         </div>
//         <div className='mt-32 ml-10 flex flex-wrap gap-10 justify-items-start'>
//             {data.map((elem, index)=>{
//                 return <Music_card key = {index} handleClick = {handleClick} image = {elem.image} singer = {elem.singer} name = {elem.name} added = {elem.added} />
//             })}
//         </div>
//     </>
//   )
// }

// export default App



// Form Handling...
// (useRef, controlled Components, react hook form)

// by useRef: iss trike me hum har input ko select krlete hain and unki value tab nikalte hain jab form submit hota hai
// import React, {useRef} from 'react'

// function App() {
//     const name = useRef(null);
//     const age = useRef(null);
//     const email = useRef(null);

//     const handleSubmit = (details) => {
//         details.preventDefault();
//         console.log(name.current.value, age.current.value, email.current.value);
//     }
//   return (
//     <form action="" onSubmit={handleSubmit}>
//         <input ref = {name} placeholder='name' type="text" />
//         <input ref = {age} placeholder='age'type="text" />
//         <input ref = {email} placeholder='email'type="text" />
//         <input type="submit" />
//     </form>
//   )
// }

// export default App


// by controlled Components: aap jab bhi kuch likhe.. useState ke through data real time par update krdein, aur jaise hi kuch type ho.. set State krdo nayi value ke barabar
// import React, {useState} from 'react'

// const App = () => {
//   const [val, setVal] = useState({name: "", email: ""});

//   const handleSubmit = (event)=>{
//     event.preventDefault();
//     console.log(val);
//   }
//   return (
//     <div>
//         <form action="" onSubmit={handleSubmit}>
//           <input onChange={(event)=>setVal({...val, name: event.target.value})}  type="text" placeholder='name'/>
//           <input onChange={(event)=>setVal({...val, email: event.target.value})} type="email" placeholder='email'/>
//           <input type="submit"/>
//         </form>
//     </div>
//   )
// }

// export default App



// by react Hook Form: 
// import React from 'react'
// import { useForm } from 'react-hook-form'

// const App = () => {
//     const {register, handleSubmit} = useForm();  // useForm hume kuch cheeze deta hai...
//   return (
//     <div>
//         <form action="" onSubmit={handleSubmit(data => console.log(data))}>
//             <input {...register('name')} type="text" placeholder='name'/>
//             <input {...register('email')} type="email" placeholder='email'/>
//             <input type="submit" />
//         </form>
//     </div>
//   ) 
// }

// export default App



// React Hook Form (Form Handling - by Love Babbar)



// form Handling Usage


// Routing... 

// import Nav from './utils/nav'
// import Routing from './utils/Routing'

// function App() {
//   return (
//     <>
//       <Nav />
//       <Routing />
//     </>
//   )
// }

// export default App

// Dynamic Routing...
// import Nav from './utils/Nav'
// import Dy_Rout_user from './utils/Dy_Rout_user'
// import UserDetail from './Components/UserDetail'

// const App = () => {
//   return (
//     <>
//     <div className='ml-44'>
//         <Nav />
//         <Dy_Rout_user />
//         {/* <UserDetail /> */}
//     </div>
//     </>
//   )
// }

// export default App


// React Router (by Love Babbar)
// import React from 'react'
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Home from './Components/Home'
// import About from './Components/About'
// import Dashboard from './Components/Dashboard'
// import Nav from './utils/Nav'
// import ParamComp from './Components/ParamComp'
// import Courses from './Components/Courses'
// import Mocktests from './Components/Mocktests'
// import Reports from './Components/Reports'
// import NotFound from './Components/NotFound'

// const router = createBrowserRouter(
//     [
//         {
//             path: "/",
//             element: 
//             <div>
//                 <Nav/>
//                 <Home/>
//             </div>
//         },

//         {
//             path: "/about",
//             element: 
//             <div>
//                 <Nav/>
//                 <About/>
//             </div>
//         },

//         {
//             path: "/dashboard",
//             element:
//             <div>
//                 <Nav/>
//                 <Dashboard/>
//             </div>,

//             children: [
//                 {
//                     path: 'courses',
//                     element: <Courses/>
//                 },

//                 {
//                     path: 'mock-tests',
//                     element: <Mocktests/>
//                 },

//                 {
//                     path: 'reports',
//                     element: <Reports/>
//                 },
//             ]
//         },

//         {
//             path: "/student/:id",
//             element:
//             <div>
//                 <Nav/>
//                 <ParamComp/>
//             </div>
//         },

//         {
//             path: '*',
//             element: <NotFound/>
//         }
//     ]
// )

// function App() {
//   return (
//     <div>
//         <RouterProvider router = {router} />
//     </div>
//   )
// }

// export default App


// useContext Hook (by Love Babbar) : Solves the Limitation of props-drilling (context provider & context consumer)
// import { createContext, useState } from 'react'
// import ChildA from './Components/ChildA'

// // Step-1: create Context
// const UserContext = createContext()

// // Step-2: Wrap all the child inside a Provider
// // Step-3: Pass value
// // Step-4: Consumer ke andar jaake consume karlo

// function App() {
//     const [user, setUser] = useState({name: "Sarthak"});
    
//   return ( 
//     <>
//         <UserContext.Provider value = {user}> 
//             <ChildA/>                
//         </UserContext.Provider>
//     </>
//   )
// }

// export default App
// export {UserContext}


// Toggle (darkMode / lightMode)
// import React from 'react'
// import ChildA from './Components/ChildA'
// import { createContext } from 'react'
// import { useState } from 'react'

// // Step:1
// const ThemeContext = createContext()

// function App() {
//     // Step:2
//     const [theme, setTheme] = useState('light');
//   return (
//     // Step:3
//     <div>
//         <ThemeContext.Provider value = {{theme, setTheme}}>
//             <div className={`h-44 w-44 border-2 border-black ${theme === 'light' ? " bg-slate-400" : "bg-black"}`}>
//                 <ChildA/>
//             </div>
//         </ThemeContext.Provider>
//     </div>
//   )
// }

// export default App
// export {ThemeContext}



// Axios & fetch API ( to get the data...)
import axios from 'axios';
import React from 'react'

const App = () => {
  const getproducts = () => {
    const api = "https://fakestoreapi.com/products/1";

    axios
      .get(api)
      .then((products) => {
        console.log(products)
      })
      .catch((err) => console.log(err))
  }
  return (
    <div className='pt-[5%] pl-[5%] '>
        <button 
            onClick={getproducts} 
            className='px-5 py-2 rounded-md bg-blue-600 text-zinc-200 text-xs'
        >
            Call Product API
        </button>
    </div>
  )
}

export default App


// Axios & fetch API ( to add the data...)
// import axios from 'axios';
// import React from 'react'

// const App = () => {
//   const addproducts = () => {
//     const api = "https://fakestoreapi.com/products";

//     //const api = "https://fakestoreapi.com/products/1";  // Get Product API

//     axios
//       .get(api)
//       .then((products) => {
//         console.log(products)
//       })
//       .catch((err) => console.log(err))

//     axios
//       .post(api, {
//         "id": 0,
//         "title": "string",
//         "price": 0.1,
//         "description": "string",
//         "category": "string",
//         "image": "http://example.com"
//       })
//       .then((res) => {
//         console.log(res)
//       })
//       .catch((err) => console.log(err))
//   }
//   return (
//     <div className='pt-[5%] pl-[5%] '>
//         <button 
//             onClick={addproducts} 
//             className='px-5 py-2 rounded-md bg-blue-600 text-zinc-200 text-xs'
//         >
//             Call Add-Product API
//         </button>
        
//         <hr className='my-10'/>

//         <ul>
//           <li className='p-5 w-full rounded-md bg-red-400'>Product Name</li>
//         </ul>
//     </div>
//   )
// }

// export default App


// ````````````````````````````` HOOKS ``````````````````````````````````
// useState: (allows you us to store & update data inside a functional component of your application.)

// import React, { useState } from 'react';

// function App() {
//   const [name, setName] = useState("");

//   const handleChange = (e) => {
//     setName(e.target.value); // user ke input ko state me store kar rahe hain
//   };

//   return (
//     <div>
//       <input type="text" placeholder="Enter your name" onChange={handleChange} />
//       <p className='text-black'>Your name is: {name}</p>
//     </div>
//   );
// }

// export default App