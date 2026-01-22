import { type AdminInfoList } from "../types"

type AdminInfoProps = {
    admin : AdminInfoList;
}

const AdminInfo : React.FC<AdminInfoProps> = ( {admin}) => {
  return (
    <div>
        <h2>Admin Information</h2>
        <p>Id : {admin.id}</p>
        <p>Name : {admin.name}</p>
        <p>Email : {admin.email}</p>
        <p>role : {admin.role}</p>
        <p>LastLogin : {admin.lastLogin.toLocaleString()}</p>
    </div>
  )
}

export default AdminInfo