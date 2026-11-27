import Card from "./Card";

function Watches(){
    return(
        <>
<h1><i>Watches</i></h1>        <div className="watch">
        <Card name="Casio" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm2Z3Y9XPXtCsxY341pWRaMDPlRWPU6YdU07DOizISaA&s" price="₹ 12000"/>
        <Card name="Skeleton" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi1qHl2ldeVAfU8eERlH5UzLv1FGaRsTjknyuq3F3loQ&s=10" price="₹ 10000"/>
        <Card name="Rolex" img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQH5zVySk6SBmZJvEEoj87-x25HRJl8sRAr_9Q3yRZxA&s=10" price="₹ 75000"/>
</div>
        </>
    )
}
export default Watches;