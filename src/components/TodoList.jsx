import { Droppable, Draggable } from "@hello-pangea/dnd";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, dispatch }) {
  return (
    <Droppable droppableId="todos-droppable">
      {(provided) => (
        <ul
          ref={provided.innerRef}
          {...provided.droppableProps}
          className="space-y-3"
        >
          {todos.map((todo, idx) => (
            <Draggable key={todo.id} draggableId={todo.id} index={idx}>
              {(prov, snapshot) => (
                <li
                  ref={prov.innerRef}
                  {...prov.draggableProps}
                  {...prov.dragHandleProps}
                >
                  <TodoItem
                    todo={todo}
                    dispatch={dispatch}
                    isDragging={snapshot.isDragging}
                  />
                </li>
              )}
            </Draggable>
          ))}
          {provided.placeholder}
        </ul>
      )}
    </Droppable>
  );
}
