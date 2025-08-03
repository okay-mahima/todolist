import React from 'react';
import TodoItem from "../Mycomponents/TodoItem";

export const Todos = (props) => {
  let mystyle = {
    minHeight: "70vh",
    margin: "40px auto"
  };

  return (
    <div className="container my-3" style={mystyle}>
      <h3 className="my-3">Todos List</h3>
      {props.todos.length === 0 ? (
        <p>No Todos to display</p>
      ) : (
        props.todos.map((todo) => {
          return (
            <React.Fragment key={todo.sno}>
              <TodoItem todo={todo} onDelete={props.onDelete} />
              <hr />
            </React.Fragment>
          );
        })
      )}
    </div>
  );
};

export default Todos;
