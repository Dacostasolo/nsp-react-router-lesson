import Todos from '../view/Todos';

function Header({ pendingTasks, view = 'todos' }) {
  return (
  <header className="flex flex-col gap-2">
      <h1 className='text-3xl font-bold'>
        {view === 'todos' ? ('Task Dashboard') : ('Completed')}
      </h1>
      <p className='text-slate-500 dark:text-slate-400'>
        {view === 'todos' ? (`You have ${pendingTasks} tasks today.`) : ('Review your past accomplishments.')}
      </p>
  </header>
  );
}


export default Header;
