import styled from './body.module.css';
import editSVG from '../assets/Edit.svg';
import trashSVG from '../assets/trash.svg';
import addSVG from '../assets/plus.svg';
import emptySVG from '../assets/Detective-check-footprint 1.svg';
import emptyDarkSVG from '../assets/Detective-check-footprint1-dark.svg';
const Body = ({
  isDark,
  todos,
  input,
  onClick,
  setInput,
  setShowForm,
  showForm,
  setTodos,
}) => {
  function handleSHow() {
    setShowForm(true);
  }

  return (
    <div className={styled.mainSection}>
      <div className={styled.container}>
        {todos.length > 0 ? (
          <ul className={styled.list}>
            {todos.map((item) => (
              <Item
                key={item.id}
                title={item.title}
                isDark={isDark}
                setTodos={setTodos}
                status={item.status}
                id={item.id}
              />
            ))}
          </ul>
        ) : (
          <ul className={isDark ? styled.emptyDark : styled.empty}>
            <img src={isDark ? emptyDarkSVG : emptySVG} alt='emptySVG' />
            <h2>Empty...</h2>
          </ul>
        )}
        <ButtonList
          className={styled.plus}
          svg={addSVG}
          alt='addSVG'
          onClick={handleSHow}
        />
      </div>
      {showForm && (
        <AddTodos
          setShowForm={setShowForm}
          isDark={isDark}
          showForm={showForm}
          setInput={setInput}
          input={input}
          todos={todos}
          onAddTodo={onClick}
        />
      )}
    </div>
  );
};

function ButtonList({ svg, alt, className, onClick }) {
  return (
    <button className={className} onClick={onClick}>
      <img src={svg} alt={alt} />
    </button>
  );
}

function Item({ isDark, title, setTodos, status, id }) {
  function handleChecked(id) {
    setTodos((todo) =>
      todo.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  }
  return (
    <li className={styled.item}>
      <div className={styled.left_section}>
        <div className={styled.checkBox}>
          <label className={styled.box}>
            <input
              type='checkbox'
              checked={status}
              onChange={() => handleChecked(id)}
            />
            <span className={styled.checkmark}></span>
          </label>
        </div>
        <label
          className={isDark ? styled.darkTitle : styled.title}
          style={status ? { textDecoration: 'line-through' } : {}}
        >
          {title}
        </label>
      </div>
      <div className={styled.right_section}>
        <ButtonList className={styled.actions} svg={editSVG} alt='edit' />
        <ButtonList className={styled.actions} svg={trashSVG} alt='trash' />
      </div>
    </li>
  );
}

function AddTodos({
  isDark,
  showForm,
  setShowForm,
  setInput,
  input,
  onAddTodo,
}) {
  return (
    <div className={showForm ? styled.formWrapper : styled.hidden}>
      <form
        className={isDark ? styled.darkFormBox : styled.formBox}
        onSubmit={onAddTodo}
      >
        <div className={isDark ? styled.darkInput : styled.input}>
          <label>NEW NOTE</label>
          <input
            type='text'
            placeholder='Input your note...'
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <div className={styled.buttons}>
          <button
            type='button'
            onClick={() => setShowForm(false)}
            className={isDark ? styled.darkCancel : styled.cancel}
          >
            CANCEL
          </button>
          <button type='submit' className={styled.submit}>
            APPLY
          </button>
        </div>
      </form>
    </div>
  );
}

export default Body;
