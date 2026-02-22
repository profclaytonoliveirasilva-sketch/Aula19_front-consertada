import { useEffect, useState } from 'react';
import './App.css';
import { getUsers,updateUser,createUser,deleteUser } from './services/Api';
import ClienteForm from './components/ClienteForm';
import ClienteLista from './components/ClienteLista';
function App() {
  const [users,setUsers] = useState([])
  const [editingUser, setEditingUser] = useState(null)
  useEffect(()=>{
    loadUsers()
  },[])
  const loadUsers = async()=>{
    const data = await getUsers()
    setUsers(data)
  }
  const handleSave = async(user)=>{ // consertar hadleSave para handleSave
    if(user.id){
      const update = await updateUser(user.id,user)
      setUsers(users.map(u=> u.id === user.id ? update : u))     
    }else{
      const newUser = await createUser(user)
      setUsers([...users,newUser])
    }
    setEditingUser(null)
  }

  const handleDelete = async(id)=>{
    await deleteUser(id)
    setUsers(users.filter(u=> u.id !== id))
  }
  const handleEdit =(user)=>{
    setEditingUser(user)
  }

  return (
    <div className="App">
      <header className="App-header">
         <ClienteForm 
        onSave={handleSave}
        editingUser={editingUser}
      />

      <ClienteLista  
        users={users}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
      </header>
    </div>
  );
}

export default App;


/*
ERROS QUE QUEBRAM O PROJETO:

e.target.nome → deve ser e.target.name

export default ClienteForm() → remover ()

function ClienteLista() → precisa receber props

export default ClienteLista() → remover ()
*/