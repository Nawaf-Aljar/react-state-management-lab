import { useState } from "react"

function App() {
  const allZombie = [
  {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
  },
]
let totalStrength = 0
let totalAgility = 0
const [team, setTeam] = useState([])
const [money, setMoney] = useState(100)
const [zombieFighters, setZombieFighters] = useState(allZombie)


team.forEach((member)=>{
  totalStrength += member.strength
})
team.forEach((member) => {
  totalAgility += member.agility
})

function handelAddFighter(fighter){
  if(money > fighter.price){
  const filteredFighters = zombieFighters.filter((oneZombie) =>{
    return oneZombie.id !== fighter.id
  })
  setZombieFighters(filteredFighters)
  const newTeam = [...team]
  newTeam.push(fighter)
  setTeam(newTeam)
  setMoney(money - fighter.price)
}
else{
  console.log("Not enough money")
}
}
function handelRemoveFighter(fighter){
  console.log(fighter)
  console.log(team)
  const filteredTeamMembers = team.filter((oneMember) =>{
    return oneMember.id !== fighter.id
  })
  console.log(filteredTeamMembers)
  setTeam(filteredTeamMembers)
  setMoney(money + fighter.price)
  setTeam(filteredTeamMembers)
  setZombieFighters([...allZombie,fighter])
}
  return (
    <>
      {zombieFighters.map(oneZombie => 
        <ul>
          <li>
            <img src={oneZombie.img} alt="ZombieImg" />
            <h2>Name: {oneZombie.name}</h2>
            <p>Price: {oneZombie.price}</p>
            <p>Strength: {oneZombie.strength}</p>
            <p>Agility: {oneZombie.agility}</p>
            <button onClick={() => {handelAddFighter(oneZombie)}}>Add Fighter</button>
          </li>
        </ul>
      )}
      <h1>Money: {money}</h1>
      <h2>Total Strength: {totalStrength}</h2>
      <h2>Total Agility: {totalAgility}</h2>
      <h1>Team: </h1>
      {team.length === 0 ? "Pick Some Team members!":""}
       {team.map(member => 
        <ul>
          <li>
            <img src={member.img} alt="ZombieImg" />
            <h3>Name: {member.name}</h3>
            <p>Price: {member.price}</p>
            <p>Strength: {member.strength}</p>
            <p>Agility: {member.agility}</p>
            <button onClick={() => {handelRemoveFighter(member)}}>Remove {member.name}</button>
          </li>
        </ul>
      )}
    </>
  )
}

export default App
