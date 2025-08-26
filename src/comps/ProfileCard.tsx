// import type { PropsWithChildren } from "react";
import BtnCard from "./BtnCard";
import "./ProfileCard.css";
export default function ProfileCard(props: any) {
  return (
    <>
      <div className="card">
        <div className="card_b">
          <img className="card_avatar" src="https://files.geektime.co.il/wp-content/uploads/2015/04/photo.jpg" alt="poto profile" />

          <div className="text_card">
            <h2 className="card_name"> {props.name} </h2>
            <p className="card_description"> xdvfgbdcbcbnfvgnh </p>
          </div>
        </div>
        <BtnCard type={props.type} />
        
      </div>
    </>
  )
}

// any = פירושו כל דבר - לא בהכרח  "ילד" כי פה הפרופרטיז של name הוא לא ילד