// import { Component } from "react"

// // 1. class components
// class App extends Component {
//   render() {
//     return <h1>Hello, React</h1>
//   }
// }

// export default App

// 2. functional component

// import { Fragment } from "react"
// For wrap elements
// 1. <Fragment></Fragment> - old
// 2. <></> - new
// 3. <div></div> - using some element

// import MyComponent from "./components/MyComponent"

// // parent component
// function App() {
//   let value: string = "shamodha"

//   return (
//     <>
//       {/* <MyComponent>
//         <h5>I'm default prop</h5>
//       </MyComponent>

//       <MyComponent>
//         <h4>I'm default props (2)</h4>
//       </MyComponent> */}

//       <MyComponent name={"shamodha"} age={18} email="shamodha7@gmail.com" />

//       <MyComponent address="colombo" />

//       <hr />
//       {console.log("")}
//       {value ? <h1>Hello, {value}</h1> : <h1>Hello, React</h1>}
//       <h1
//         className="test"
//         // style={{
//         //   backgroundColor: "red"
//         // }}
//       >
//         Hello, {value || "React"}
//       </h1>
//       <h2>this is react</h2>
//       <h2>app component</h2>
//     </>
//   )
// }

// export default App

// --------------------------------- List --------------------------
// import UserDeatail from "./components/UserDetails"

// // only for default export
// // import dataSet from "./data/user-data"

// // export
// // only can use using exported name
// import { value, dataList } from "./data/user-data"

// const App = () => {
//   // const newList = dataList.forEach - // false
//   // const newList = dataList.map((data) => {return {data?.name}})

//   return (
//     <>
//       <h1>User details list</h1>
//       <hr />
//       {dataList?.map((data, index) => {
//         return (
//           <UserDeatail
//             key={index}
//             name={data?.name}
//             age={data?.age}
//             isAdmin={data?.isAdmin}
//             email={data?.email}
//           />
//         )
//       })}
//       {/* <UserDeatail name="shamodha" age={18} isAdmin={true} />
//       <UserDeatail
//         name="sahan"
//         age={17}
//         isAdmin={false}
//         email="shamodha7@gmail.com"
//       />
//       <UserDeatail name="jhon" age={25} isAdmin={false} /> */}
//     </>
//   )
// }

//  --------------------------------- event handling -------------------------

// // click event -
// const App = () => {
//   const handleButtonClick = (e: any) => {
//     console.log("Your clicked me 😒")
//     e.target.textContent = "Ouch 😥"
//   }

//   // handleButtonClick()

//   return (
//     <>
//       <button onClick={handleButtonClick}>Click me 😏</button>
//       <h1></h1>
//       {/* onClick={(e)=>{}} */}
//       {/* onDoubleClick */}
//     </>
//   )
// }

// -------------------- Hooks ---------------------

// ------------------- state -------------------

// import { useState } from "react"

// const App = () => {
//   // let count: number = 0
//   const [count, setCount] = useState(0)

//   const incriment = () => {
//     setCount((prev) => prev + 1)
//   }
//   const decriment = () => {
//     setCount((prev) => prev - 1)
//   }
//   const reset = () => {
//     setCount(0)
//   }
//   return (
//     <>
//       <h1>Count : {count}</h1>
//       <div>
//         <button onClick={() => incriment()}>+</button>
//         <button onClick={() => reset()}>reset</button>
//         <button onClick={() => decriment()}>-</button>
//       </div>
//     </>
//   )
// }

// -------------------- form --------------------
import { useState } from "react"

const App = () => {
  const [name, setName] = useState<string>("")
  const [age, setAge] = useState<number>(0)
  const [email, setEmail] = useState<string>("")

  const [users, setUsers] = useState<any[]>([])

  const addUser = () => {
    if (!name || !email || !age) {
      return alert("Please fill all fields..!")
    }

    const user = { name, email, age }
    setUsers((prev) => [...prev, user]) // ...prev - old array data

    setName("")
    setAge(0)
    setEmail("")
  }

  return (
    <div
      className="w-full bg-red-300"
      // style={{
      //   width: "100%"
      // }}
    >
      <h4
        className="font-bold flex"
        // style={{
        //   fontWeight: "bold",
        //   display: "flex"
        // }}
      >
        Name: {name}, Age: {age}, Email: {email}
      </h4>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        placeholder="name"
      />
      <input
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        type="number"
        placeholder="age"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="text"
        placeholder="email"
      />
      <button onClick={(e) => addUser()}>Save</button>
      {users?.map((data, index) => (
        <div>
          <h5>Name: {data?.name}</h5>
          <h5>Age: {data?.age}</h5>
          <h5>Email: {data?.email}</h5>
          <hr />
        </div>
      ))}
    </div>
  )
}

export default App
