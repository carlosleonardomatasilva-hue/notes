import axios from "axios";

const baseURl= '/api/notes/'

const getAll = () =>{
    const request = axios.get(baseURl)
    const nonExisting={
        id:10000,
        content: 'Esta nota no esta grabada en el servidor',
        important:true
    }
    return request.then(response => response.data.concat(nonExisting))
}

const create = newObj =>{
    const request = axios.post(baseURl, newObj)
    return request.then(response => response.data)
}

const update = (id,newObj) =>{
    const request = axios.put(`${baseURl}/${id}`, newObj)
    return request.then(response => response.data)

}

export default {getAll, create, update}