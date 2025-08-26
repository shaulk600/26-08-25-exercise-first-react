import "./BtnCard.css";

export default function BtnCard(props: any) {
    // const p:string = props;

    return (

        <div className="btn">
            <button className={`card_button 
            ${props.type === "frind" && "green"} 
            ${props.type === "teacher" && "blue"}
            ${props.type === "student" && "purple"}
            `} >
                send
            </button>
        </div>

    )
}
// אפשר לעשות גם ככה :
//  ${(props.type === "teacher" && "blue") ||
// (props.type === "student" && "purple")}
// `}>

// הסינטקס הזה :
//  ${(props.type === "frinds" && "green")}
// אומר : במידה וזה frinds א זה יהיה green זה לא אומר AND
// או שזה גם אומר ו.. וגם אומר אז. ..