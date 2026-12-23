import { useState } from 'react';
import Pills from '../components/Pills';
import Coordination from '../components/Coordination';
import LabTools from '../components/LabTools';
import MolarMass from '../components/MolarMass';
import Crossword from '../components/Crossword';
import { ElementGame, Flashcards, IupacGame, Scramble } from '../components/Games';
import Tools from './Tools';
export default function Fun() {
  const [tab, setTab] = useState('Games');
  return (<><h1 className="text-3xl font-extrabold">Fun and Tools</h1>
    <Pills items={['Games', 'Chemistry', 'Study']} value={tab} onChange={setTab} />
    {tab === 'Games' ? <><Flashcards /><IupacGame /><ElementGame /><Scramble /><Crossword /></> : tab === 'Chemistry' ? <><Coordination /><MolarMass /><LabTools /></> : <Tools />}</>);
}
