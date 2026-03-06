import logo from './logo.svg';
import './App.css';
import Counter from './components/Counter';
import Text from './components/Text';
import Users from './components/Users';
import { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [invites, setInvites] = useState([]);

    useEffect(() => {
    const fetchUsers = async () => {

      const response = await fetch('https://reqres.in/api/users', {
       // method: 'POST',
        headers: {
          'x-api-key': 'reqres_bc01a16c8d594fd89051a1662cb5539c',
          'Content-Type': 'application/json',
        },
       // body: JSON.stringify(payload),
      }).then(res => res.json()).then(json => {setUsers(json.data)});
    //  const json = await response.json();
    //  setUsers(json);
    };

    fetchUsers();
  }, []);

  const onChangeValue = (event)=>{
    setSearchValue(event.target.value);
  }

  const onClickInvite = (id) =>{
    if(invites.includes(id)) setInvites(prev => prev.filter(ch => ch !== id));
    else setInvites(prev => [...prev, id]);
    
    }


  return (
    <div className='main'>
      {/* <Counter></Counter> */}
      {/* <Text></Text> */}

      <Users 
      users={users} 
      searchValue={searchValue} 
      onChangeValue={onChangeValue}
      invites={invites} onClickInvite={onClickInvite}
      >

      </Users>
    </div>
  );
}

export default App;
