
import './App.css'
import {UsersList} from './components/UsersList.tsx';
import {AddUserForm} from './components/AddUserForm.tsx';

function App() {


  return (
    <div style={{padding: 20}}>
        <h1>React Query List</h1>
        <AddUserForm/>
        <UsersList/>
    </div>
  )
}

export default App
