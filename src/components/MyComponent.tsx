// clild component
const MyComponent = ({ name, age, email, address, children }: any) => {
// const { name, age, email, address, children } = prop

//   console.log(prop) // prop is object
  // object distraction
  // prop = { name, age, email, children }
  // prop.name

  return (
    <>
      <hr />
      <h1>{name}</h1>
      <h1>{age}</h1>
      <h1>{email}</h1>
      <h1>{address}</h1>
      {children}
      <h1>Hello</h1>
      <h2>This is my first component</h2>
    </>
  )
}

export default MyComponent
