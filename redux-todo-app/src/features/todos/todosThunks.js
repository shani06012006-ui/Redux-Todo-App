export const FETCH_TODOS_REQUEST = 'todos/FETCH_REQUEST';
export const FETCH_TODOS_SUCCESS = 'todos/FETCH_SUCCESS';
export const FETCH_TODOS_FAILURE = 'todos/FETCH_FAILURE';

export const fetchTodos = () => async (dispatch) => {
  dispatch({ type: FETCH_TODOS_REQUEST });           // loading state
  try {
    const res  = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
    const data = await res.json();
    dispatch({ type: FETCH_TODOS_SUCCESS, payload: data }); // success
  } catch (err) {
    dispatch({ type: FETCH_TODOS_FAILURE, payload: err.message }); // error
  }
};