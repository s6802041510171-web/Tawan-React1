import tawan from'../Image/5.jpg';

function Student(props){
    return (
        <div style={{color:'pink',textAlign:'center',backgroundColor:'black'}}>
            <img src={tawan} alt="tawan" width={500} height={500}/>
            <br/>
            Name:{props.name}
            <br/>
            ID:{props.id}
            <br/>
            IG:{props.ig}
            <br/>
        </div>
    )
}
export default Student;