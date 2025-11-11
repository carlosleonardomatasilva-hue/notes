const NotificationSuccess = ({mensaje}) =>{
 if(mensaje == null){
    return null
 }
 return(
    <div className="success">
        {mensaje}
    </div>
 )
}

export default NotificationSuccess

