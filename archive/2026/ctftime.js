const CTFTIME_DATA = {};
CTFTIME_DATA.tasks = challengesData.map(e=>e.displayName);
CTFTIME_DATA.standings = [];
const {sortedSolves, sortedPlayers} = getSolvePlayerData();
const timeSortedPlayers = sortedPlayers.sort((a,b)=>a[1]!=b[1]?(b[1]-a[1]):(
	sortedSolves.findLastIndex(e=>e.playerId==a[0])-sortedSolves.findLastIndex(e=>e.playerId==b[0])
));
timeSortedPlayers.filter(e=>myLittleScoreboard.includes(e[0])).forEach(([uuid,totalPoints],i)=>{
	const standing = {
		"pos": i+1,
		"team": getPlayerName(uuid),
		"score": totalPoints,
		"taskStats": {},
	};
	solvesData.filter(e=>e.playerId==uuid).forEach((solve)=>{
		standing.taskStats[challengesData.find(e=>e.name==solve.challengeName).displayName] =  {
			"points": calculateChallPoints(solve.challengeName),
			"time": Math.floor((new Date(solve.solvedAt)).getTime()),
		}
	});
	if (Object.values(standing.taskStats).reduce((a,b)=>a+b.points,0) != standing.score)
		throw new Error("points don't add up!");
	CTFTIME_DATA.standings.push(standing);
});
console.log(JSON.stringify(CTFTIME_DATA))
