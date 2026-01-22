
import { type Info } from "../types"

type UserInfoProps = {
  user : Info ;
}

const UserInfo: React.FC<UserInfoProps> = ({ user }) => {
  return (
    <div>
      <h2>User Information</h2>
      <p>Id: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>email: {user.email}</p>
    </div>
  )
}

export default UserInfo