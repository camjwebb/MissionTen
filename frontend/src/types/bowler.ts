export type bowler = {
    bowlerId: number,
    bowlerFirstName: string,
    bowlerLastName: string,
    bowlerAddress: string,
    bowlerCity: string,
    bowlerState: string,
    bowlerZip: string,
    bowlerPhoneNumber: string,
    teamId : number,
    team: {
        teamId: number,
        teamName: string,
    };
};