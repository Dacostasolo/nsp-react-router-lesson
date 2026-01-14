import Button from "./Button";
import {useState} from 'react';


function Input({ onAdd }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    // prevent default action
    e.preventDefault();

    const submittedValue = value.trim();
    console.log(submittedValue);

    if(submittedValue === '') return;

    // clear input field
    setValue('');

    onAdd(submittedValue);
  };

  const handleChange = (e) => {
    // handle input change
    setValue(e.target.value);
  }

  return (
    <div className="mb-6 mt-4">
      <form className="flex gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={value}
          onChange={handleChange}
          className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none 
      focus:ring-2 focus:ring-indigo-500 transition-all bg-white w-[200px] md:w-[400px] lg:w-[600px]"
        />
        <Button type="submit" variant="addTask">
          Add Task
        </Button>
      </form>
    </div>
  );
}

export default Input;
