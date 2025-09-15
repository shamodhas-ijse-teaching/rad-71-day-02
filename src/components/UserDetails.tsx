interface UserDeatailPropsType {
  name: string
  age: number
  isAdmin: boolean
  email?: string // this is optional
}

const UserDeatail = ({ name, age, email, isAdmin }: UserDeatailPropsType) => {
  return (
    <div>
      <h1>Name : {name}</h1>
      <p>Age : {age}</p>
      <p>Email : {email}</p>
      <p>Admin : {isAdmin ? "Yes" : "No"}</p>
      <hr />
    </div>
  )
}

export default UserDeatail
