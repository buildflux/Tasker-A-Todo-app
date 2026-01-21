import { useState, useRef } from "react";
import { v4 as uuidv4 } from "uuid";
import allCaughtUp from "./assets/all-caught-up.png"
function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [activeTodo, setActiveTodo] = useState()
  const [AllTodo, setAllTodo] = useState()
  const [completedTodo, setCompletedTodo] = useState()
  const [img, setImg] = useState(<>

  <img className="w-30.75 rounded-xl" src={allCaughtUp} alt="" />
  <div className="title text-sm font-bold mt-3.5 mb-2.75"><h2>All caught up!</h2></div>
  <p className="text-xs text-gray-400 font-semibold ">Take a break or add a new task </p>
  <p className="text-xs text-gray-400 font-semibold mb-4">to get started</p>
  </>)
   const [value, setValue] = useState(`${0} tasks`)
   const btnAll = useRef()
   const btnActive = useRef()
   const btnCompleted = useRef()
  const handleChange = (e) => {
    setTodo(e.target.value);
  };
  const handleAdd = () => {
    if (todo.trim() === "") return;
    setTodos([...todos, { id: uuidv4(), todo, isComplete: false }]);
    setValue(`${todos.length + 1} tasks`)
    setTodo("");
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
  };
  const handleEdit = () => {};
  const handleDelete = (itemId) => {
    let id = itemId;
    let newTodo = todos.filter((todo) => todo.id !== id);
    setValue(`${todos.length - 1} tasks`)
    setTodos(newTodo);
  };

  const handleAll = () => {
    
  }
  const handleActive = () => {
    let newTodos = todos.filter((item) => item.isComplete === false)
    setTodos(newTodos)
  }
  const handleCompleted = () => {
    let newTodos = todos.filter((item) => item.isComplete === true)
    setTodos(newTodos)
    setCompletedTodo(todos)
  }
  return (
    <>

      <div className="cont h-full w-[calc(screen-6px)] ">
        <div className="card w-[40vw] my-7  rounded-2xl shadow-xl mx-auto  border-t border-gray-200 max-h-[calc(40vh + 3px)] ">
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
            <button ref={btnAll} className=" m-1 p-1 w-9.25 h-5.75 text-[11px] font-semibold text-gray-400 hover:bg-gray-100 rounded-2xl hover:text-black transition-all duration-200 ease-in-out" onClick={handleAll}>All</button>
            <button ref={btnActive} className="m-1 p-1.5 px-2 text-gray-400 font-semibold text-[11px] hover:bg-gray-100 rounded-2xl hover:text-black transition-all duration-200 ease-in-out" onClick={handleActive}>Active</button>
            <button ref={btnCompleted} className="m-1 p-1.5 px-2 text-gray-400 font-semibold text-[11px] hover:bg-gray-100 rounded-2xl hover:text-black transition-all duration-200 ease-in-out" onClick={handleCompleted}>Completed</button>
          </div>
          <div className="w-full h-px shadow-2xl bg-gray-100 mb-3  line"></div>
          <div className="card2 rounded-b-2xl h-[40vh] shadow-b-xl">
            <div className="todos-container max-h-full overflow-y-auto flex justify-center items-center flex-col  rounded-2xl ">
              {todos.length===0?img:''}
              {todos.map((item) => {
                return (
                  <div key={item.id}
                    className={
                      "todos flex items-center  justify-between w-[90%] border-gray-300 rounded-xl p-2.75 m-4 gap-5 transition-all duration-500 ease-in-out  border"
                    }
                  >
                    <input
                      type="checkbox"
                      name={item.id}
                      onChange={handleCheck}
                      value={item.isComplete}
                      id=""
                    />
                    <div
                      className={
                        item.isComplete
                          ? "line-through text-gray-300 transition-all duration-400 ease-in-out"
                          : ""
                      }
                    >
                      {item.todo}
                    </div>
                    <div className="common flex gap-2.75 mx-2 items-center">
                      <div
                        className="edit  w-4.75 h-4.75 flex justify-center items-center hover:bg-gray-200 rounded-full transition-all duration-400 ease-in-out"
                        onClick={handleEdit}
                      >
                        <span className="material-symbols-outlined font cursor-pointer">
                          edit
                        </span>
                      </div>
                      <button
                        className="delete hover:bg-red-100 w-4.75 h-4.75 hover:rounded-full flex justify-center items-center bg-red50 p-1 hover:text-red-400 transition-all duration-300 ease-in-out"
                        onClick={() => {
                          handleDelete(item.id);
                        }}
                        value={item.id}
                      >
                        <span className="material-symbols-outlined font cursor-pointer ">
                          ink_eraser
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
