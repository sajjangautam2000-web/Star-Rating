import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import "./Star.css"
const positions=[1,2,3,4,5];
function Star()
{
    const [rate,setRate]=useState(0);
    const [hoverRating,setHoverRating]=useState(0)
    return(
        <div className="container">
            <div className="heading">STAR-RATING</div>
            <div className="stars">
                { positions.map((p)=>{
            const activeRating = hoverRating > 0 ? hoverRating : rate;
            return(
                <FontAwesomeIcon icon={faStar} 
                key={p} 
                onClick={()=>setRate(rate===p?0:p)} 
                className={p<=activeRating ? "active" : "inactive"}
                onMouseEnter={()=>setHoverRating(p)}
                onMouseLeave={()=>setHoverRating(0)}
                />
            )
        })}
            </div>
            <div className="rate-display">{rate}/5</div>
        </div>
    )
}
export default Star