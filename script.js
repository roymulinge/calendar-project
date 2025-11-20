// Event Storage
const events = [{
    title:"Zoom Meeting",
    date: new Date(2025, 10, 18),
    location: "Nairobi",
    attendees: new Set(["Alice", "Brian"])
},
{
  title:"Project Launch",
  date: new Date(2025, 10, 22),
  location: "Kisumu",
  attendees: new Set(["Roy", "King"])
},
{
  title: "Client Presentation",
  date: new Date(2025, 11, 10),
  location: "Westlands",
  attendees: new Set(["Hope"])
}
];
const organizer = new WeakMap();

const titleInput = document.getElementById("title");
const dateInput = document.getElementById("date");
const locationInput = document.getElementById("location");
const attendeeInput = document.getElementById("attendee");
const addBtn = document.getElementById("addBtn");
const eventsTable = document.querySelector("#eventsTable tbody");

// Add Event
addBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const date = dateInput.value;
  const location = locationInput.value.trim();
  const attendee = attendeeInput.value.trim();

  if (!title || !date || !location){
    alert("Please fill in all fields except attendee.")
    return;
  }

  const newEvent = {
    title,
    date: new Date(date),
    location,
    attendees: new Set(),
    toJSON(){
        return{
           title:this.title,
           formattedDate: this.date.toLocaleDateString(),
           location: this.location,
           attendees: [...this.attendees]
        };
    }
  };

  if (attendee) newEvent.attendees.add(attendee);

  events.push(newEvent);
  organizer.set(newEvent, "Unknown Organizer");

  renderEvents();
  clearInputs();
});


   





// Render table

function renderEvents(){
    eventsTable.innerHTML = "";

    events.forEach((event, index)=>{
        const row = document.createElement("tr");

        const attendeesList = [...event.attendees].join(", ");

        row.innerHTML = `
           <td>${event.title}</td>
           <td>${event.date.toDateString()}</td>
           <td>${event.location}</td>
           <td>${attendeesList}</td>
           <td>
             <button onclick="deleteEvent(${index})">Delete</button>
           </td>
           `;

        eventsTable.appendChild(row);
    });
}

//Delete Event
function deleteEvent(index){
    events.splice(index, 1);
    renderEvents();
}

//Events in the next 7 days
const next7Btn = document.getElementById("next7Btn");

next7Btn.addEventListener("click",()=>{
    const today = new Date();
    const next7 = new Date();
    next7.setDate(today.getDate() + 7);

    const upcoming = events.filter(event =>
      event.date >= today&& event.date <= next7
    );

    renderFilteredEvents(upcoming);
});
    


// Convert To JSON
  function convertEventsToJSON(){
    return JSON.stringify(events, null, 2);
  }

//Find event with most attendees
function mostAttendees(){
  if (events.length === 0) return null;
  return events.reduce((max, current) =>
  current.attendees.size > max.attendees.size ? current :max);
}

console.log(mostAttendees());

const mostBtn = document.getElementById("mostBtn");

mostBtn.addEventListener("click", () => {
    const event = mostAttendees();
    if (!event) {
      alert("No events available.");
      return;
    }

    renderFilteredEvents([event]);
});


function clearInputs(){
    titleInput.value = "";
    dateInput.value = "";
    locationInput.value ="";
    attendeeInput.value = "";
}

// ----------------------------------------------------------------------------------------------

const displayBtn = document.getElementById("displayBtn");

displayBtn.addEventListener("click", () =>{
     renderEvents();
});

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", ()=>{
  const query = searchInput.value.trim().toLowerCase();

  if(!query){
    renderEvents();
    return;
  }

  const filtered = events.filter(event =>
    event.title.toLowerCase().includes(query) ||
    event.location.toLowerCase().includes(query)
  );
   
  renderFilteredEvents(filtered);

});

function renderFilteredEvents(list){
  eventsTable.innerHTML = "";
   
  list.forEach((event)=>{
    const row = document.createElement("tr");
    const attendeesList = [...event.attendees].join(", ");


    const realIndex = events.indexOf(event);

    row.innerHTML =`
           <td>${event.title}</td>
           <td>${event.date.toDateString()}</td>
           <td>${event.location}</td>
           <td>${attendeesList}</td>
           <td>
             <button onclick="deleteEvent(${realIndex})">Delete</button>
           </td>
           `;
    
           eventsTable.appendChild(row);


  });
}



