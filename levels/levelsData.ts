
export const levelsData = [
  {
    "id": 1,
    "type": "choice",
    "title": "Find the biggest fruit",
    "hint": "Don't look at the physical size on screen, think about real life!",
    "solution": "Watermelon is naturally the largest.",
    "config": {
      "correctIndex": 1
    }
  },
  {
    "id": 2,
    "type": "drag_bridge",
    "title": "Help the cat reach the fish",
    "hint": "Can you move the plank to cross the water?",
    "solution": "Drag the plank to the center.",
    "config": {
      "targetZone": { "x": [100, 250], "y": [100, 250] },
      "startPos": { "x": 40, "y": 300 }
    }
  },
  {
    "id": 3,
    "type": "input",
    "title": "How many holes are in this shirt?",
    "hint": "Remember: shirts have two sides and holes can go through!",
    "solution": "8 holes: neck, 2 sleeves, bottom, and 2 double-sided holes in the middle.",
    "config": {
      "answer": "8"
    }
  },
  {
    "id": 4,
    "type": "drag_sun",
    "title": "Wake up the owl",
    "hint": "Owls are nocturnal. When do they wake up?",
    "solution": "Drag the sun off-screen to make it night.",
    "config": {
      "exitThreshold": { "x": [-60, 350], "y": -60 }
    }
  },
  {
    "id": 5,
    "type": "fridge_elephant",
    "title": "Put the elephant into the fridge",
    "hint": "Is the elephant too big? Try to make it smaller.",
    "solution": "Open the fridge and click the elephant multiple times to shrink it.",
    "config": {
      "minScale": 0.5,
      "shrinkStep": 0.2
    }
  },
  {
    "id": 6,
    "type": "hidden_object",
    "title": "Find the hidden star",
    "hint": "It's not in the sky... maybe someone is hiding it behind the clouds?",
    "solution": "Drag the middle cloud away to reveal the star.",
    "config": {
      "targetSprite": "star",
      "hiders": [
        { "id": 1, "x": 40, "y": 60 },
        { "id": 2, "x": 160, "y": 120 },
        { "id": 3, "x": 280, "y": 70 }
      ],
      "hiddenIndex": 1
    }
  }
];
