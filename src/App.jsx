
import './App.css'
import moment from "moment";

function App() {

  const sevenDays = []

  for (let index = 0; index < 7; index++) {
     const hours = []
    const day = moment().clone().add(index, "days")
    let hour = day.clone().hour(9).minute(0)
    while (hour.hour() <= 22) {
      hours.push(hour.format("hh A"))
      hour =  hour.clone().add(1, "hour")

    }
    sevenDays.push({
      name: day.format("dddd"),
      date: day.format("YYYY-MM-DD"),
      hours: hours,
      // start: day.clone().hour(9).minute(0).format("hh:mm A"),
      // end: day.clone().hour(10).minute(0).format("hh:mm P"),
    });

  }
  return (
    <>
      <div >
        {
          sevenDays.map((item, index) => (
            <div key={index}>
              <p>{index + 1} - {item.name} - {item.date}</p>
              <div>
                hello guys im learning to make a new branches for code safety////////////////////////////////////////
                /////////////////////////////////////////////////////////////
                hours-
                {
                  item.hours.map((item1, index1)=>(
                    <span key={index1}>{item1}</span>
                  ))
                }
              </div>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default App
