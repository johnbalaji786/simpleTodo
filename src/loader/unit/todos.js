import axios from "axios";

const todosLoader = async () => {

    const response = await axios
        .get('https://699e65c278dda56d396a251b.mockapi.io/todos')
    return response.data || [];

     
}


export default todosLoader;