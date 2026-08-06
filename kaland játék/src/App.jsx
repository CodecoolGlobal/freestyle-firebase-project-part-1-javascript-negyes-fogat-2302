import { useState, useEffect } from "react";
import Mainmenu from "./Components/Main menu/Mainmenu";
import Game from "./Components/Game/Game";
import { GameContext } from "./Components/Context/GameContext";
import Editor from "./Components/Editor/Editor";
const data = {
  "book": {
    "id": "halallabirintus",
    "title": "Halállabirintus",
    "author": "Steve Jackson",
    "version": "1.0",
    "language": "hu",
    "startSectionId": "gate",
    "coverUrl": "/covers/halallabirintus.jpg"
  },
  "player": {
    "startingStats": {
      "skill": 10,
      "stamina": 20,
      "luck": 9,
      "gold": 10
    },
    "startInventoryItemIds": [
      "sword",
      "leather-armour"
    ]
  },
  "settings": {
    "diceCount": 2,
    "damagePerHit": 4,
    "allowSave": true,
    "maxInventorySlots": 12
  },
  "sections": [
    {
      "id": "gate",
      "chapter": 1,
      "title": "A Ködlő Kapu",
      "text": "Az éjszaka sűrű köde elnyeli a hegyi utat. A kapun három kulcslyuk látszik, de csak az egyik valódi.",
      "imageUrl": "/sections/foggy-gate.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": null,
      "choices": [
        {
          "id": "search-ruins",
          "text": "Átkutatod a romokat",
          "nextSectionId": "raven-shrine",
          "requirements": [],
          "effects": []
        },
        {
          "id": "unlock-gate",
          "text": "A rozsdás kulccsal kinyitod a kaput",
          "nextSectionId": "hall",
          "requirements": [
            {
              "type": "hasItem",
              "itemId": "rusty-key"
            }
          ],
          "effects": [
            {
              "type": "removeItem",
              "itemId": "rusty-key"
            }
          ]
        },
        {
          "id": "force-gate",
          "text": "Megpróbálod feltörni",
          "nextSectionId": "hall",
          "requirements": [],
          "effects": [
            {
              "type": "stat",
              "stat": "stamina",
              "value": -3
            }
          ]
        }
      ],
      "editorPosition": {
        "x": 150,
        "y": 300
      }
    },
    {
      "id": "raven-shrine",
      "chapter": 1,
      "title": "A Hollók Szentélye",
      "text": "Egy fekete kőoltáron holló figyel. A lábánál kulcs csillan.",
      "imageUrl": "/sections/raven-shrine.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": "raven-riddle",
      "choices": [
        {
          "id": "return-gate",
          "text": "Visszatérsz a kapuhoz",
          "nextSectionId": "gate",
          "requirements": [],
          "effects": []
        }
      ],
      "editorPosition": {
        "x": 450,
        "y": 120
      }
    },
    {
      "id": "hall",
      "chapter": 2,
      "title": "A Csarnok",
      "text": "Balra mozaikos ajtó, jobbra karmolásnyomos tölgyfaajtó, egyenesen pedig lépcső vezet le.",
      "imageUrl": "/sections/great-hall.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": null,
      "choices": [
        {
          "id": "wolf-door",
          "text": "Belépsz a karmolt ajtón",
          "nextSectionId": "wolf-den",
          "requirements": [],
          "effects": []
        },
        {
          "id": "mosaic-door",
          "text": "Megvizsgálod a mozaikot",
          "nextSectionId": "mosaic",
          "requirements": [],
          "effects": []
        },
        {
          "id": "stairs",
          "text": "Lemész a lépcsőn",
          "nextSectionId": "crypt",
          "requirements": [],
          "effects": []
        }
      ],
      "editorPosition": {
        "x": 450,
        "y": 300
      }
    },
    {
      "id": "wolf-den",
      "chapter": 2,
      "title": "A Csontfogú Farkas",
      "text": "Egy csontfehér bundájú farkas veti magát rád.",
      "imageUrl": "/sections/wolf-den.jpg",
      "enemyId": "bone-wolf",
      "eventId": null,
      "puzzleId": null,
      "choices": [],
      "editorPosition": {
        "x": 750,
        "y": 180
      }
    },
    {
      "id": "armory",
      "chapter": 3,
      "title": "Az Elfeledett Fegyvertár",
      "text": "A farkas mögötti szobában rozsdás vértek, kötél és egy gyógyital vár.",
      "imageUrl": "/sections/armory.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": null,
      "choices": [
        {
          "id": "take-rope",
          "text": "Elteszed a kötelet",
          "nextSectionId": "hall",
          "requirements": [],
          "effects": [
            {
              "type": "addItem",
              "itemId": "silk-rope"
            }
          ]
        },
        {
          "id": "drink-potion",
          "text": "Megiszod a gyógyitalt",
          "nextSectionId": "hall",
          "requirements": [],
          "effects": [
            {
              "type": "stat",
              "stat": "stamina",
              "value": 5
            }
          ]
        }
      ],
      "editorPosition": {
        "x": 1050,
        "y": 180
      }
    },
    {
      "id": "mosaic",
      "chapter": 3,
      "title": "A Négy Hold Mozaikja",
      "text": "A köveken holdfázisok vannak. A felirat egy élő, mégis tüdő nélküli dologról kérdez.",
      "imageUrl": "/sections/mosaic-door.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": "fire-riddle",
      "choices": [
        {
          "id": "return-hall",
          "text": "Vissza a csarnokba",
          "nextSectionId": "hall",
          "requirements": [],
          "effects": []
        }
      ],
      "editorPosition": {
        "x": 750,
        "y": 420
      }
    },
    {
      "id": "courtyard",
      "chapter": 4,
      "title": "Az Elhagyott Udvar",
      "text": "Egy páncélos goblin őrzi a kút mellett álló ezüst ládát.",
      "imageUrl": "/sections/courtyard.jpg",
      "enemyId": "armoured-goblin",
      "eventId": null,
      "puzzleId": null,
      "choices": [],
      "editorPosition": {
        "x": 1050,
        "y": 420
      }
    },
    {
      "id": "crypt",
      "chapter": 3,
      "title": "A Suttogó Kripta",
      "text": "A falon egy néma lovag szobra áll, előtte pecsételt kőajtó.",
      "imageUrl": "/sections/crypt.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": null,
      "choices": [
        {
          "id": "solve-tomb",
          "text": "Megoldod a sírkő rejtvényét",
          "nextSectionId": "tomb-riddle",
          "requirements": [],
          "effects": []
        },
        {
          "id": "return-hall",
          "text": "Visszatérsz a csarnokba",
          "nextSectionId": "hall",
          "requirements": [],
          "effects": []
        }
      ],
      "editorPosition": {
        "x": 750,
        "y": 620
      }
    },
    {
      "id": "tomb-riddle",
      "chapter": 3,
      "title": "A Néma Lovag",
      "text": "A szobor kardján rovás: „Mindenki hordoz engem, de senki sem láthatja a sajátját.”",
      "imageUrl": "/sections/silent-knight.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": "name-riddle",
      "choices": [
        {
          "id": "return-crypt",
          "text": "Vissza a kriptába",
          "nextSectionId": "crypt",
          "requirements": [],
          "effects": []
        }
      ],
      "editorPosition": {
        "x": 1050,
        "y": 820
      }
    },
    {
      "id": "underground-lake",
      "chapter": 4,
      "title": "A Föld Alatti Tó",
      "text": "Fekete víz zárja el az utat. A túlparton kék ajtó vár, fölötte hold alakú mélyedés.",
      "imageUrl": "/sections/underground-lake.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": null,
      "choices": [
        {
          "id": "use-moonstone",
          "text": "Beilleszted a Holdkövet",
          "nextSectionId": "bridge",
          "requirements": [
            {
              "type": "hasItem",
              "itemId": "moonstone"
            }
          ],
          "effects": []
        },
        {
          "id": "swim",
          "text": "Megpróbálsz átúszni",
          "nextSectionId": "eel-lake",
          "requirements": [],
          "effects": [
            {
              "type": "stat",
              "stat": "stamina",
              "value": -2
            }
          ]
        },
        {
          "id": "return-crypt",
          "text": "Visszamész a kriptába",
          "nextSectionId": "crypt",
          "requirements": [],
          "effects": []
        }
      ],
      "editorPosition": {
        "x": 1350,
        "y": 760
      }
    },
    {
      "id": "eel-lake",
      "chapter": 4,
      "title": "A Mélytavi Angolna",
      "text": "Hosszú, fogakkal teli angolna tekeredik a lábadra.",
      "imageUrl": "/sections/eel-lake.jpg",
      "enemyId": "deep-eel",
      "eventId": null,
      "puzzleId": null,
      "choices": [],
      "editorPosition": {
        "x": 1650,
        "y": 620
      }
    },
    {
      "id": "well",
      "chapter": 5,
      "title": "Az Ezüstkút",
      "text": "A kúton egy lakat van. Az ezüst kulcs beleillik.",
      "imageUrl": "/sections/silver-well.jpg",
      "enemyId": null,
      "eventId": "well-healing",
      "puzzleId": null,
      "choices": [
        {
          "id": "unlock-well",
          "text": "Kinyitod a lakatot",
          "nextSectionId": "bridge",
          "requirements": [
            {
              "type": "hasItem",
              "itemId": "silver-key"
            }
          ],
          "effects": [
            {
              "type": "stat",
              "stat": "stamina",
              "value": 2
            }
          ]
        },
        {
          "id": "return-hall",
          "text": "Visszamész a csarnokba",
          "nextSectionId": "hall",
          "requirements": [],
          "effects": []
        }
      ],
      "editorPosition": {
        "x": 1350,
        "y": 300
      }
    },
    {
      "id": "bridge",
      "chapter": 5,
      "title": "A Sötét Híd",
      "text": "A fekete szakadék felett csak néhány korhadt palló maradt.",
      "imageUrl": "/sections/dark-bridge.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": null,
      "choices": [
        {
          "id": "use-rope",
          "text": "Kötéllel biztosítod magad és átkelsz",
          "nextSectionId": "guardian",
          "requirements": [
            {
              "type": "hasItem",
              "itemId": "silk-rope"
            }
          ],
          "effects": []
        },
        {
          "id": "run",
          "text": "Vakmerően átfutsz",
          "nextSectionId": "guardian",
          "requirements": [],
          "effects": [
            {
              "type": "stat",
              "stat": "stamina",
              "value": -4
            }
          ]
        },
        {
          "id": "return-hall",
          "text": "Visszafordulsz a csarnokba",
          "nextSectionId": "hall",
          "requirements": [],
          "effects": []
        }
      ],
      "editorPosition": {
        "x": 1650,
        "y": 420
      }
    },
    {
      "id": "guardian",
      "chapter": 6,
      "title": "A Mélység Őre",
      "text": "Az árnyalak hosszú kardot ránt a kék láda előtt.",
      "imageUrl": "/sections/abyss-guardian.jpg",
      "enemyId": "abyss-guardian",
      "eventId": null,
      "puzzleId": null,
      "choices": [],
      "editorPosition": {
        "x": 1950,
        "y": 420
      }
    },
    {
      "id": "treasure",
      "chapter": 7,
      "title": "A Kék Láda",
      "text": "Az őr szertefoszlik. Megtaláltad a Labirintus térképét és a kijárat felé vezető utat.",
      "imageUrl": "/sections/blue-chest.jpg",
      "enemyId": null,
      "eventId": null,
      "puzzleId": null,
      "isEnding": true,
      "choices": [],
      "editorPosition": {
        "x": 2250,
        "y": 420
      }
    }
  ],
  "enemies": [
    {
      "id": "bone-wolf",
      "name": "Csontfogú farkas",
      "description": "Csontfehér bundájú, vad ragadozó.",
      "imageUrl": "/enemies/bone-wolf.jpg",
      "skill": 7,
      "stamina": 11,
      "armor": 0,
      "goldReward": 4,
      "dropItemIds": [
        "wolf-fang"
      ],
      "onDefeatNextSectionId": "armory",
      "combat": {
        "canFlee": false
      }
    },
    {
      "id": "armoured-goblin",
      "name": "Páncélos goblin",
      "description": "Rozsdás láncinget és tompa lándzsát visel.",
      "imageUrl": "/enemies/armoured-goblin.jpg",
      "skill": 8,
      "stamina": 14,
      "armor": 1,
      "goldReward": 8,
      "dropItemIds": [
        "silver-key"
      ],
      "onDefeatNextSectionId": "well",
      "combat": {
        "canFlee": true,
        "fleeToSectionId": "hall"
      }
    },
    {
      "id": "deep-eel",
      "name": "Mélytavi angolna",
      "description": "A fekete víz fogas réme.",
      "imageUrl": "/enemies/deep-eel.jpg",
      "skill": 8,
      "stamina": 13,
      "armor": 0,
      "goldReward": 0,
      "dropItemIds": [
        "water-amulet"
      ],
      "onDefeatNextSectionId": "bridge",
      "combat": {
        "canFlee": false
      }
    },
    {
      "id": "abyss-guardian",
      "name": "A Mélység Őre",
      "description": "Árnyékból és hideg acélból formált őrző.",
      "imageUrl": "/enemies/abyss-guardian.jpg",
      "skill": 9,
      "stamina": 18,
      "armor": 2,
      "goldReward": 15,
      "dropItemIds": [
        "labyrinth-map"
      ],
      "onDefeatNextSectionId": "treasure",
      "combat": {
        "canFlee": false
      }
    }
  ],
  "items": [
    {
      "id": "sword",
      "name": "Kard",
      "type": "weapon",
      "description": "Megbízható kezdőfegyver.",
      "stackable": false,
      "usable": false,
      "effects": {
        "skill": 0
      }
    },
    {
      "id": "leather-armour",
      "name": "Bőrvért",
      "type": "armor",
      "description": "Könnyű, kopott páncél.",
      "stackable": false,
      "usable": false,
      "effects": {
        "armor": 1
      }
    },
    {
      "id": "rusty-key",
      "name": "Rozsdás kulcs",
      "type": "quest",
      "description": "A Ködlő Kapu zárjához való.",
      "stackable": false,
      "usable": false
    },
    {
      "id": "silk-rope",
      "name": "Selyemkötél",
      "type": "quest",
      "description": "Biztonságos átkeléshez használható.",
      "stackable": false,
      "usable": false
    },
    {
      "id": "moonstone",
      "name": "Holdkő",
      "type": "quest",
      "description": "A föld alatti tó ajtajának kulcsa.",
      "stackable": false,
      "usable": false
    },
    {
      "id": "silver-key",
      "name": "Ezüst kulcs",
      "type": "quest",
      "description": "Az Ezüstkút lakatját nyitja.",
      "stackable": false,
      "usable": false
    },
    {
      "id": "healing-potion",
      "name": "Gyógyital",
      "type": "consumable",
      "description": "Visszaadja az életerőt.",
      "stackable": true,
      "usable": true,
      "effects": {
        "stamina": 4
      }
    },
    {
      "id": "wolf-fang",
      "name": "Farkasagyar",
      "type": "treasure",
      "description": "A csontfogú farkas trófeája.",
      "stackable": true,
      "usable": false
    },
    {
      "id": "water-amulet",
      "name": "Vízi amulett",
      "type": "quest",
      "description": "A fekete tó átkát gyengíti.",
      "stackable": false,
      "usable": false
    },
    {
      "id": "labyrinth-map",
      "name": "Labirintus térképe",
      "type": "quest",
      "description": "A győzelem bizonyítéka.",
      "stackable": false,
      "usable": false
    }
  ],
  "events": [
    {
      "id": "well-healing",
      "type": "heal",
      "onceOnly": true,
      "message": "A kút ezüstös vize felfrissít.",
      "effects": {
        "stamina": 2
      }
    },
    {
      "id": "spike-trap",
      "type": "damage",
      "onceOnly": true,
      "message": "Csapdába léptél.",
      "effects": {
        "stamina": -2
      }
    },
    {
      "id": "luck-test",
      "type": "luck",
      "onceOnly": false,
      "message": "Próbára teszed a szerencséd.",
      "effects": {
        "luck": -1
      }
    }
  ],
  "puzzles": [
    {
      "id": "raven-riddle",
      "question": "Minél többet veszel el belőlem, annál nagyobb leszek. Mi vagyok?",
      "acceptedAnswers": [
        "gödör",
        "godor"
      ],
      "success": {
        "message": "A holló elrepül, a kulcs a tenyeredbe hull.",
        "nextSectionId": "gate",
        "effects": [
          {
            "type": "addItem",
            "itemId": "rusty-key"
          },
          {
            "type": "stat",
            "stat": "luck",
            "value": 1
          }
        ]
      },
      "failure": {
        "message": "A holló megsebzi a kezed.",
        "effects": [
          {
            "type": "stat",
            "stat": "stamina",
            "value": -2
          }
        ]
      }
    },
    {
      "id": "fire-riddle",
      "question": "Nem élek, mégis növekszem; nincs tüdőm, mégis levegő kell nekem. Mi vagyok?",
      "acceptedAnswers": [
        "tűz",
        "tuz"
      ],
      "success": {
        "message": "A mozaikajtó lassan feltárul.",
        "nextSectionId": "courtyard",
        "effects": [
          {
            "type": "stat",
            "stat": "gold",
            "value": 3
          }
        ]
      },
      "failure": {
        "message": "A mozaikból láng csap fel.",
        "effects": [
          {
            "type": "stat",
            "stat": "stamina",
            "value": -3
          }
        ]
      }
    },
    {
      "id": "name-riddle",
      "question": "Mindenki hordoz engem, de senki sem láthatja a sajátját. Mi vagyok?",
      "acceptedAnswers": [
        "név",
        "nev"
      ],
      "success": {
        "message": "A néma lovag félreáll, és egy Holdkövet hagy maga után.",
        "nextSectionId": "underground-lake",
        "effects": [
          {
            "type": "addItem",
            "itemId": "moonstone"
          }
        ]
      },
      "failure": {
        "message": "A lovag kardja végigsúrolja a vállad.",
        "effects": [
          {
            "type": "stat",
            "stat": "stamina",
            "value": -2
          }
        ]
      }
    }
  ]
}
export const MAIN_URL =
  "https://negyes-fogat-game-default-rtdb.europe-west1.firebasedatabase.app/";
const DATA_URL = MAIN_URL + "data.json";

function App() {
  const [isInGame, setIsInGame] = useState(false);
  const [playerState, setPlayerState] = useState({});
  const [gameData, setGameData] = useState(data);
  const [loadingState, setLoadingState] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isEditing, setIsEditing] = useState(false)

  /*useEffect(() => {
    async function fetchGameData() {
      try {
        setLoadingState(true);
        setErrorMessage("");

        const response = await fetch(DATA_URL);

        if (!response.ok) {
          throw new Error("Failed to load game data.");
        }
        const gameData = await response.json();
        setGameData(Object.values(gameData)[0]);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setLoadingState(false);
      }
    }

    fetchGameData();
  }, []);*/

  if (loadingState) {
    return <div className="loading">Loading game...</div>;
  }

  if (errorMessage) return <div className="error">{errorMessage}</div>;
  if (isEditing) return <Editor gameData={gameData}/>
  return (
    <GameContext
      value={{
        gameData: gameData,
        playerState: playerState,
        setPlayerState: setPlayerState,
        setErrorMessage: setErrorMessage,
      }}
    >
      {
        isInGame ? (
          <Game /> /*Game shit*/
        ) : (
          <Mainmenu setIsInGame={setIsInGame} setIsEditing={setIsEditing} MAIN_URL={MAIN_URL} />
        ) /*Main menu*/
      }
    </GameContext>
  );
}

export default App;

