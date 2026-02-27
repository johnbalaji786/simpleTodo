import axios from "axios";

const todoLoader = async ({ params }) => {
    const { id } = params;

    const response = await axios.get(`https://699e65c278dda56d396a251b.mockapi.io/todos/${id}`);
    return response.data || {};
}

export default todoLoader;