import Card from "./Card";
function Mobile()
{
    return(
    
        <>
  <h1>Mobiles</h1>

        <div className="mobile">
            <Card name="Vivo" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCeR1Y1So9-6yTZR464JQyz8nm28r6ZsQy4SN7a7OWgg&s" price="₹ 22000"/>
            <Card name="iphone" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUMFRZRkkns4M2jmjGxOZprax3knZairil1EpOf9zysw&s=10" price="₹ 145000"/> 
            <Card name =" Google" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwiDUzAQBQFZ-W5tepBSfEItV2CX-3xRUz0MZLHGBtAA&s=10" price="₹ 56000"/>

</div>
        </>
   ) 
}
export default Mobile;