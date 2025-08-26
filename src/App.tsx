import ProfilePage from "./comps/ProfilePage";
import ProfileCard from "./comps/ProfileCard";
import FooterPage from "./comps/FooterPage";

import  "./App.css";
export default function App() {
  return (
    <div >
      App
      <ProfilePage />
      <div className="ppp">

        <ProfileCard type="frind" name="addsfd" />
        <ProfileCard type="teacher" name="frg" />
        <ProfileCard type="student" name="cdbgbc" />
      </div>
      <FooterPage />
    </div>
  )
}
