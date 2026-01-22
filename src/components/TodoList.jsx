import React from 'react'

const TodoList = ({ todos, handleCheck, handleEdit, handleDelete}) => {
  return (
    <div className='g-1 w-full flex flex-col items-center'>
       {todos.map((item) => {
                return (
                  <div key={item.id}
                    className={
                      "todos flex items-center justify-between w-[90%] border-gray-300 rounded-xl p-2.75 mx-4 my-2 gap-5 transition-all duration-500 ease-in-out border overflow-hidden"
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
                        onClick={()=> {handleEdit(item.id)}}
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
  )
}

export default TodoList
