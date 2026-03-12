import { useEffect, useState } from 'react';
import type {bowler} from './types/bowler';

function BowlerList() {
    const [bowlers, setBowlers] = useState<bowler[]>([]);

    useEffect(() => {
        const fetchBowlers = async () => {
            const response = await fetch('https://localhost:5000/api/bowler');  
            const data = await response.json();
            console.log(data);
            setBowlers(data);
        };
        fetchBowlers();
    }, []);

    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>Bowler First Name</th>
                        <th>Bowler Last Name</th>
                        <th>Bowler Address</th>
                        <th>Bowler City</th>
                        <th>Bowler State</th>
                        <th>Bowler Zip</th>
                        <th>Bowler Phone Number</th>
                        <th>Team Name</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        bowlers.map((bowler) => (
                            <tr key={bowler.bowlerId}>
                                <td>{bowler.bowlerFirstName}</td>
                                <td>{bowler.bowlerLastName}</td>
                                <td>{bowler.bowlerAddress}</td>
                                <td>{bowler.bowlerCity}</td>
                                <td>{bowler.bowlerState}</td>
                                <td>{bowler.bowlerZip}</td>
                                <td>{bowler.bowlerPhoneNumber}</td>
                                <td>{bowler.team.teamName}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    )
}

export default BowlerList;