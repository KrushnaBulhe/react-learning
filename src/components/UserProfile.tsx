import { useState } from "react";

interface userProfileState {
  name: string;
  email: string;
  age: number;
}

const UserProfile = () => {
  const [profile, setProfile] = useState<userProfileState>({
    name: "",
    email: "",
    age: 0,
  });

  const updateName = (name: string) => {
    setProfile((prevProfile) => ({ ...prevProfile, name }));
  };

  const updateEmail = ( email : string) => {
    setProfile((prevProfile)=>({...prevProfile , email}))
  }

  const updateAge = (age : number) => {
    setProfile((prevProfile)=>({...prevProfile , age}))
  }

  return (
    <div>
      <h2>UserProfile Info</h2>
      <input
        type="text"
        placeholder="Name"
        value={profile.name}
        onChange={(e) => updateName(e.target.value)}
      />

      <input
        type="text"
        placeholder="email"
        value={profile.email}
        onChange={(e) => updateEmail(e.target.value)}
      />

      <input
        type="number"
        placeholder="age"
        value={profile.age > 0 ? profile.age : ''}
        onChange={(e) => updateAge(Number(e.target.value))}
      />

      <h2>Profile Summary</h2>
      <li>Name : { profile.name}</li>
      <li>Email : { profile.email}</li>
      <li>Age : { profile.age}</li>
    </div>
  );
};

export default UserProfile;
