import requests
import json

data = {
	"mls": requests.get("https://x3c.tf/my-little-scoreboard.json").json(),
	"players": requests.get("https://x3c.tf/api/players").json(),
	"solves": requests.get("https://x3c.tf/api/solves").json(),
	"challenges": requests.get("https://x3c.tf/api/challenges").json(),
}
with open("data.json", "w") as f:
	json.dump(data,f)