const ToDoItem = () => {
  const text = 'Wash clothes';
  const completed = false;
  return <div className={completed ? 'Completed' : ''}>{text}</div>;
};
export default ToDoItem;
