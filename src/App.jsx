import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import allCaughtUp from "./assets/all-caught-up.png";
import TodoList from "./components/TodoList";
function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  
  const saveToLos = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  useEffect(() => {
    let storageString = localStorage.getItem('todos')
    if (storageString){
      let todos = JSON.parse(localStorage.getItem('todos'))
      setTodos(todos)
    }
  }, [])
  
  const [img, setImg] = useState(
    <div className="flex flex-col justify-center items-center">  
      <img className="w-30.75 rounded-xl" src={allCaughtUp} alt="" />
      <div className="title text-sm font-bold mt-3.5 mb-2.75">
        <h2>All caught up!</h2>
      </div>
      <p className="text-xs text-gray-400 font-semibold">
        Take a break or add a new task
      </p>
      <p className="text-xs text-gray-400 font-semibold mb-4">to get started</p>
    </div>,
  );
  const [value, setValue] = useState('0 tasks');
  const handleChange = (e) => {
    setTodo(e.target.value);
  };
  
  const handleAdd = () => {
    if (todo.trim() === "") return;
    setTodos([...todos, { id: uuidv4(), todo, isComplete: false }]);
    setValue(`${todos.length + 1} tasks`);
    setTodo("");
    saveToLos()
  };
  const handleCheck = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((items) => {
      return items.id === id;
    });
    console.log(`the index is ${index}`);
    let newTodo = [...todos];
    newTodo[index].isComplete = !newTodo[index].isComplete;
    setTodos(newTodo);
    console.log(newTodo);
    saveToLos()
  };
  const handleEdit = (itemID) => {
    let id = itemID
    let todo = todos.filter(item => item.id === id)
    let newTodos = todos.filter(obj => obj.id !== id)
    setTodo(todo[0].todo)
    setTodos(newTodos)
    saveToLos()
  };
  const handleDelete = (itemId) => {
    let id = itemId;
    let newTodo = todos.filter((todo) => todo.id !== id);
    setValue(`${todos.length - 1} tasks`);
    setTodos(newTodo);

  };
  

  const handleAll = () => {
    setFilter("all");
  };
  const handleActive = () => {
    setFilter("active");
  };
  const handleCompleted = () => {
    setFilter("completed");
  };
  const getFilteredTodos = () => {
    if (filter === "active") return todos.filter((item) => !item.isComplete);
    if (filter === "completed") return todos.filter((item) => item.isComplete);
    return todos;
  };
  const handleAllDelete = () => {
    let newTodos = todos.filter((item) => !item.isComplete);
    let goneTodos = todos.filter((item) => item.isComplete);
    let goneTodosLen = Object.keys(goneTodos).length
    console.log(todos.length)
    setTodos(newTodos);
    setValue(`${Math.abs(todos.length - goneTodosLen)} tasks`)
    
  };

  return (
    <>
      <div className="cont max-lg:w-screen h-full w-[calc(screen-6px)] ">
        <div className="card w-[40vw] my-7 max:lgw-full  border rounded-2xl shadow-2xl mx-auto border-t border-gray-200 max-h-[calc(40vh + 3px)] ">
          <div className="common flex justify-between items-center ">
            <div className="heading text-xl font-bold m-4">Good Morning</div>
            <div className="task w-10.5 text-[10px] h-3.75 bg-[#F1EBFD] rounded-2xl p-0.5 flex justify-center items-center font-semibold text-[#7C3BED] m-4">
              <p>{value}</p>
            </div>
          </div>
          <div className="input-section flex items-center relative">
            <input
              onChange={handleChange}
              value={todo}
              type="text"
              placeholder="What needs to be done?"
              className="bg-[#F9FAFB] p-1.75 mx-4 rounded-xl w-[77%] focus:outline-[#F1EBFD]"
            />
            <button
              className="bg-[#BA9AF4] flex justify-center items-center rounded-full absolute right-[26%] cursor-pointer"
              onClick={handleAdd}
            >
              <span className="material-symbols-outlined text-[21px] text-white p-0.75">
                add
              </span>
            </button>
          </div>
          <div className="buttons m-4">
            <button
              className={
                filter === "all"
                  ? "bg-black text-white m-1 p-1 w-9.25 h-5.75 text-[11px] font-semibold rounded-2xl transition-all ease-in-out duration-300"
                  : "text-gray-400 hover:bg-gray-200  hover:text-black transition-all duration-200 ease-in-out m-1 p-1 w-9.25 h-5.75 text-[11px] font-semibold rounded-2xl"
              }
              onClick={handleAll}
            >
              All
            </button>
            <button
              className={
                filter === "active"
                  ? "transition-all ease-in-out duration-300 m-1 p-1.5 px-2 font-semibold text-[11px] bg-black text-white rounded-2xl"
                  : "m-1 p-1.5 px-2 text-gray-400 font-semibold text-[11px] hover:bg-gray-200 rounded-2xl hover:text-black transition-all duration-200 ease-in-out"
              }
              onClick={handleActive}
            >
              Active
            </button>
            <button
              className={
                filter === "completed"
                  ? "m-1 p-1.5 px-2 font-semibold text-[11px] bg-black transition-all duration-300 ease-in-out text-white rounded-2xl"
                  : "m-1 p-1.5 px-2 text-gray-400 font-semibold text-[11px] hover:bg-gray-200 rounded-2xl hover:text-black transition-all duration-200 ease-in-out"
              }
              onClick={handleCompleted}
            >
              Completed
            </button>
          </div>
          <div className="w-full h-px shadow-2xl  bg-gray-100 mb-3  line"></div>
          <div className="card2 rounded-b-2xl h-[40vh] shadow-b-xl relative">
            <div className="todos-container h-full overflow-y-auto flex justify-center items-center flex-col mb-6 ">
              {todos.length === 0 ? img: ""}
              <TodoList
                todos={getFilteredTodos()}
                handleCheck={handleCheck}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
              />
            </div>
            <div className="delet-All-container w-full h-12 absolute -bottom-4  flex justify-center">
              <button
                onClick={handleAllDelete}
                className="delete border-gray-100 z-10 border-t max-h-8 group rounded-b-2xl bg-white w-full flex justify-center items-center gap-1.75"
              >
                <div className="bin">
                  <span className="material-symbols-outlined text-gray-400 icon group-hover:text-red-400 transition-all duration-400 ease-in-out">
                    delete
                  </span>
                </div>
                <p className="text-[9px] font-semibold text-gray-400 group-hover:text-red-400 transition-all duration-400 ease-in-out">
                  CLEAR COMPLETED
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
