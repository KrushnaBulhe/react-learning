
import User from './components/User';
import UserInfo from './components/UserInfo'
import Button from './components/Button'
import AdminInfo from './components/AdminInfo';
import {type Info , type AdminInfoList} from "./types"
import Counter from './components/Counter';
import UserProfile from './components/UserProfile';
import ToDo from './components/ToDo';
 

const App = () => {

  const user: Info = {
    id :1,
    name : "krushna",
    email : "krushna@gmail.com"
  }

  const admin:AdminInfoList = {
    id : 2 ,
    name: "nikhil",
    email:"nikhil@gmail.com",
    role : "admin",
    lastLogin: new Date()

  }


  return (
    <div>
      <User name="krushna" age={22} isStudent={true}/>
      <Button label="click" onClick={()=>console.log("clicked")} disabled={false} />
      <UserInfo user={user}/>
      <AdminInfo admin={admin}/>
      <Counter/>
      <UserProfile/>
      <ToDo/>
    </div>
  )
}

export default App