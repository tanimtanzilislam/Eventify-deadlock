import EventsList from "./components/EventsList";
import MyEvents from "./components/MyEvents";



<Routes>
  <Route path="/events" element={<EventsList/>}/>
  <Route path="/my-events" element={<MyEvents/>}/>
  <Route path="/event/:id" element={<EventDetail />} />
</Routes>
